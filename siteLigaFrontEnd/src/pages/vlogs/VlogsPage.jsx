import { useEffect, useState } from "react"
import "./VlogsPage.css"
import likeIcon from "../../assets/likeIcon.svg"
import searchIcon from "../../assets/searchIcon.svg"

export default function VlogsPage({ user, token, openVlog }) {
  const [vlogs, setVlogs] = useState([])
  const [leaderboard, setLeaderboard] = useState([])
  const [allTags, setAllTags] = useState([])
  const [searchText, setSearchText] = useState("")
  const [filterOpen, setFilterOpen] = useState(false)
  const [tagSearch, setTagSearch] = useState("")
  const [selectedTags, setSelectedTags] = useState([])
  const [mobileIndex, setMobileIndex] = useState(0)

  // Aducem vlogurile din backend (filtrate dupa tag-uri daca sunt selectate)
  async function loadVlogs() {
    try {
      let url = "http://localhost:5000/api/vlogs"
      if (selectedTags.length > 0) {
        url = url + "?tags=" + selectedTags.join(",")
      }
      const res = await fetch(url)
      const data = await res.json()
      setVlogs(data)
    } catch (err) {
      console.log("Eroare la incarcarea vlogurilor:", err)
    }
  }

  async function loadLeaderboardAndTags() {
    try {
      const resTop = await fetch("http://localhost:5000/api/vlogs/leaderboard")
      const dataTop = await resTop.json()
      setLeaderboard(dataTop)

      const resTags = await fetch("http://localhost:5000/api/tags")
      const dataTags = await resTags.json()
      setAllTags(dataTags)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    loadVlogs()
  }, [selectedTags])

  useEffect(() => {
    loadLeaderboardAndTags()
  }, [])

  function toggleTag(tag) {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
    setMobileIndex(0)
  }

  async function handleLike(e, vlogId) {
    e.stopPropagation()
    if (!token) {
      alert("Intra in cont ca sa poti da like!")
      return
    }

    const res = await fetch("http://localhost:5000/api/vlogs/" + vlogId + "/like", {
      method: "PATCH",
      headers: {
        Authorization: "Bearer " + token
      }
    })
    if (res.ok) {
      loadVlogs()
      loadLeaderboardAndTags()
    }
  }

  // Filtrare locala dupa bara de Search de sus
  const filteredVlogs = vlogs.filter((v) => {
    const q = searchText.toLowerCase()
    return (
      v.title.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q) ||
      (v.tags || []).some((t) => t.toLowerCase().includes(q))
    )
  })

  const visibleTags = allTags.filter((t) =>
    t.toLowerCase().includes(tagSearch.toLowerCase())
  )

  function renderCard(vlog) {
    const isLiked = user && vlog.likedBy && vlog.likedBy.includes(user.id)

    return (
      <div key={vlog._id} className="vlog-card" onClick={() => openVlog(vlog)}>
        <div className="vlog-thumb">
          {vlog.imageUrl && <img src={vlog.imageUrl} alt={vlog.title} />}
          <span className="play-icon">▷</span>
        </div>

        <div className="card-header-row">
          <h3>{vlog.title}</h3>
          <button
            className={isLiked ? "like-btn liked" : "like-btn"}
            onClick={(e) => handleLike(e, vlog._id)}
          >
            <img src={likeIcon} alt="Like" width="18" />
            <span>{vlog.likes}</span>
          </button>
        </div>

        <div className="card-views">{vlog.views} views</div>

        <div className="card-tags">
          <span>Tags:</span>
          {(vlog.tags || []).map((t, index) => (
            <span key={index} className="tag-badge">
              {t}
            </span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="vlogs-page">
      <div className="search-bar-box">
        <input
          type="text"
          placeholder="Search"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value)
            setMobileIndex(0)
          }}
        />
        <img src={searchIcon} alt="Search" />
      </div>

      <div className="vlogs-layout">
        {/* Stanga: VLOGURI IT */}
        <div className="panel-it-vlogs">
          <h2 className="panel-title">VLOGURI IT</h2>

          <div className="filter-row">
            <button
              className="btn-dark"
              style={{ padding: "8px 16px", fontSize: "14px" }}
              onClick={() => setFilterOpen(!filterOpen)}
            >
              ▼ Filters {selectedTags.length > 0 ? "(" + selectedTags.length + ")" : ""}
            </button>

            {filterOpen && (
              <div className="filter-popover">
                <strong style={{ display: "block", textAlign: "center", fontSize: "13px" }}>
                  FILTER BY TAGS
                </strong>
                <input
                  type="text"
                  placeholder="Cauta tag..."
                  value={tagSearch}
                  onChange={(e) => setTagSearch(e.target.value)}
                />
                <div className="tags-list">
                  {visibleTags.map((tag) => (
                    <button
                      key={tag}
                      className={selectedTags.includes(tag) ? "tag-btn selected" : "tag-btn"}
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                {selectedTags.length > 0 && (
                  <button
                    onClick={() => setSelectedTags([])}
                    style={{
                      marginTop: "10px",
                      width: "100%",
                      background: "#222",
                      color: "#fff",
                      border: "none",
                      padding: "5px",
                      borderRadius: "8px",
                      fontSize: "12px"
                    }}
                  >
                    Sterge filtrele
                  </button>
                )}
              </div>
            )}
          </div>

          {filteredVlogs.length === 0 ? (
            <p style={{ textAlign: "center", padding: "24px" }}>
              Nu am gasit niciun vlog.
            </p>
          ) : (
            <>
              <div className="vlogs-grid">
                {filteredVlogs.map((vlog) => renderCard(vlog))}
              </div>

              <div className="mobile-carousel">
                {renderCard(filteredVlogs[mobileIndex % filteredVlogs.length])}
                <div className="carousel-controls">
                  <button
                    className="btn-dark"
                    style={{ padding: "6px 14px" }}
                    onClick={() =>
                      setMobileIndex(
                        mobileIndex === 0 ? filteredVlogs.length - 1 : mobileIndex - 1
                      )
                    }
                  >
                    ‹ Anterior
                  </button>
                  <button
                    className="btn-dark"
                    style={{ padding: "6px 14px" }}
                    onClick={() => setMobileIndex((mobileIndex + 1) % filteredVlogs.length)}
                  >
                    Urmator ›
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Dreapta: MOST LIKED */}
        <div className="panel-most-liked">
          <h2 className="panel-title">MOST LIKED</h2>
          <div className="leaderboard-list">
            {leaderboard.map((vlog) => renderCard(vlog))}
          </div>
        </div>
      </div>
    </div>
  )
}