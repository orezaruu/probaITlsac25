import { useEffect, useState } from "react"
import "./Profile.css"

export default function Profile({ user, token, onUpdateUser, openVlog }) {
  const [allVlogs, setAllVlogs] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingVlog, setEditingVlog] = useState(null)
  const [showEditProfile, setShowEditProfile] = useState(false)

  // Campuri pentru vlog nou
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [tagsText, setTagsText] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [videoUrl, setVideoUrl] = useState("")

  // Campuri pentru editare profil
  const [editUsername, setEditUsername] = useState(user ? user.username : "")
  const [editPhone, setEditPhone] = useState(user ? user.phone : "")

  async function loadMyVlogs() {
    try {
      const res = await fetch("http://localhost:5000/api/vlogs")
      const data = await res.json()
      setAllVlogs(Array.isArray(data) ? data : [])
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    loadMyVlogs()
  }, [])

  if (!user) return null

  const displayedVlogs =
    user.role === "admin"
      ? allVlogs
      : allVlogs.filter((v) => v.authorId === user.id)

  async function handleCreateVlog(e) {
    e.preventDefault()
    if (!title.trim()) return

    const tagsArray = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t !== "")

    try {
      const res = await fetch("http://localhost:5000/api/vlogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          tags: tagsArray.length > 0 ? tagsArray : ["IT"],
          imageUrl: imageUrl.trim(),
          videoUrl: videoUrl.trim()
        })
      })

      if (res.ok) {
        setTitle("")
        setDescription("")
        setTagsText("")
        setImageUrl("")
        setVideoUrl("")
        setShowCreateModal(false)
        loadMyVlogs()
      }
    } catch (err) {
      console.log(err)
    }
  }

  async function handleSaveEditVlog(e) {
    e.preventDefault()
    if (!editingVlog || !editingVlog._id) return

    const tagsArray = (editingVlog.tagsInput || "")
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t !== "")

    try {
      const res = await fetch("http://localhost:5000/api/vlogs/" + editingVlog._id, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          title: editingVlog.title,
          description: editingVlog.description,
          tags: tagsArray
        })
      })

      if (res.ok) {
        setEditingVlog(null)
        loadMyVlogs()
      } else {
        const errData = await res.json()
        alert(errData.mesaj)
      }
    } catch (err) {
      console.log(err)
    }
  }

  async function handleDeleteVlog(vlogId) {
    if (!vlogId) return
    try {
      const res = await fetch("http://localhost:5000/api/vlogs/" + vlogId, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + token
        }
      })

      if (res.ok) {
        setEditingVlog(null)
        loadMyVlogs()
      } else {
        const errData = await res.json()
        alert(errData.mesaj)
      }
    } catch (err) {
      console.log(err)
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault()
    try {
      const res = await fetch("http://localhost:5000/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          username: editUsername,
          phone: editPhone
        })
      })
      if (res.ok) {
        const updated = await res.json()
        onUpdateUser(updated)
        setShowEditProfile(false)
      }
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-circle">
            {(user.username || "U").charAt(0).toUpperCase()}
          </div>

          <div className="profile-details">
            <h1>
              {user.username} {user.role === "admin" ? "(Admin)" : ""}
            </h1>
            <p style={{ fontSize: "14px" }}>Email: {user.email}</p>
            <p style={{ fontSize: "14px" }}>Telefon: {user.phone}</p>

            <div className="profile-sub-row">
              <strong>Subscribers: {user.subscribers || 0}</strong>
              <button
                className="btn-dark"
                style={{ padding: "8px 18px", fontSize: "14px" }}
                onClick={() => {
                  setEditUsername(user.username)
                  setEditPhone(user.phone)
                  setShowEditProfile(true)
                }}
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        <div className="my-vlogs-header">
          <button
            className="btn-dark"
            style={{ padding: "8px 18px", fontSize: "14px" }}
            onClick={() => setShowCreateModal(true)}
          >
            Post a vlog
          </button>
          <h2>{user.role === "admin" ? "All Vlogs (Admin)" : "My Vlogs"}</h2>
          <div style={{ width: "90px" }} />
        </div>

        {displayedVlogs.length === 0 ? (
          <p style={{ textAlign: "center", padding: "20px" }}>
            Nu ai postat niciun vlog inca. Apasa pe "Post a vlog"!
          </p>
        ) : (
          <div className="my-vlogs-grid">
            {displayedVlogs.map((vlog) => (
              <div key={vlog._id} className="my-vlog-item">
                <div className="vlog-thumb" onClick={() => openVlog(vlog)}>
                  {vlog.imageUrl && <img src={vlog.imageUrl} alt={vlog.title} />}
                  <span className="play-icon">▷</span>
                </div>

                <div className="my-vlog-footer">
                  <strong
                    style={{ textTransform: "uppercase", cursor: "pointer" }}
                    onClick={() => openVlog(vlog)}
                  >
                    {vlog.title}
                  </strong>
                  <button
                    className="dots-btn"
                    onClick={() =>
                      setEditingVlog({
                        ...vlog,
                        tagsInput: (vlog.tags || []).join(", ")
                      })
                    }
                  >
                    ⋮
                  </button>
                </div>

                <div style={{ fontSize: "12px" }}>▶ {vlog.views} views</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL POST A VLOG */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: "16px", textAlign: "center" }}>Post a new vlog</h2>
            <form onSubmit={handleCreateVlog}>
              <div className="modal-field">
                <label>Video name:</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Vlog Workshop IT"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label>Description:</label>
                <input
                  type="text"
                  placeholder="Scrie o scurta descriere..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label>Tags (separate prin virgula):</label>
                <input
                  type="text"
                  placeholder="Ex: IT, Workshop, Sidequest"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label>Placeholder image URL (optional):</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label>Video URL (optional):</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                />
              </div>

              <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "16px" }}>
                <button type="submit" className="btn-dark">
                  Post vlog
                </button>
                <button
                  type="button"
                  className="btn-dark"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT / DELETE VLOG */}
      {editingVlog && (
        <div className="modal-overlay" onClick={() => setEditingVlog(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: "16px", textAlign: "center" }}>Editare Vlog</h2>
            <form onSubmit={handleSaveEditVlog}>
              <div className="modal-field">
                <label>Video name:</label>
                <input
                  type="text"
                  value={editingVlog.title || ""}
                  onChange={(e) =>
                    setEditingVlog({ ...editingVlog, title: e.target.value })
                  }
                />
              </div>

              <div className="modal-field">
                <label>Description:</label>
                <input
                  type="text"
                  value={editingVlog.description || ""}
                  onChange={(e) =>
                    setEditingVlog({ ...editingVlog, description: e.target.value })
                  }
                />
              </div>

              <div className="modal-field">
                <label>Tags:</label>
                <input
                  type="text"
                  value={editingVlog.tagsInput || ""}
                  onChange={(e) =>
                    setEditingVlog({ ...editingVlog, tagsInput: e.target.value })
                  }
                />
              </div>

              <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "16px" }}>
                <button type="submit" className="btn-dark">
                  Save
                </button>
                <button
                  type="button"
                  className="btn-dark"
                  style={{ backgroundColor: "#dc2626" }}
                  onClick={() => handleDeleteVlog(editingVlog._id)}
                >
                  Delete video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT PROFILE */}
      {showEditProfile && (
        <div className="modal-overlay" onClick={() => setShowEditProfile(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: "16px", textAlign: "center" }}>Edit Profile</h2>
            <form onSubmit={handleSaveProfile}>
              <div className="modal-field">
                <label>Username:</label>
                <input
                  type="text"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                />
              </div>
              <div className="modal-field">
                <label>Telefon:</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                />
              </div>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "16px" }}>
                <button type="submit" className="btn-dark">
                  Salveaza
                </button>
                <button
                  type="button"
                  className="btn-dark"
                  onClick={() => setShowEditProfile(false)}
                >
                  Inchide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}