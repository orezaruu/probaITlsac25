import { useEffect, useState } from "react"
import likeIcon from "../assets/likeIcon.svg"

export default function ModalVlog({ vlog, user, token, onClose, onUpdateVlog }) {
  const [commentText, setCommentText] = useState("")
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!vlog || !vlog._id) return
    fetch("http://localhost:5000/api/vlogs/" + vlog._id + "/view", {
      method: "PATCH"
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && data._id) onUpdateVlog(data)
      })
      .catch((err) => console.log(err))
  }, [vlog._id])

  if (!vlog) return null

  const amDatLike = user && vlog.likedBy && vlog.likedBy.includes(user.id)

  async function handleLike() {
    if (!token) {
      alert("Trebuie sa fii logat ca sa dai like!")
      return
    }
    const res = await fetch("http://localhost:5000/api/vlogs/" + vlog._id + "/like", {
      method: "PATCH",
      headers: {
        Authorization: "Bearer " + token
      }
    })
    const data = await res.json()
    if (res.ok) {
      onUpdateVlog(data)
    }
  }

  async function handleAddComment(e) {
    e.preventDefault()
    if (!commentText.trim()) return

    const res = await fetch("http://localhost:5000/api/vlogs/" + vlog._id + "/comment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        author: user ? user.username : "Vizitator IT",
        text: commentText.trim()
      })
    })
    const data = await res.json()
    if (res.ok) {
      onUpdateVlog(data)
      setCommentText("")
    }
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        zIndex: 100
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "#2248d8",
          color: "#ffffff",
          width: "100%",
          maxWidth: "820px",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "20px",
          padding: "28px 34px",
          position: "relative"
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "14px",
            right: "18px",
            background: "none",
            border: "none",
            color: "#ffffff",
            fontSize: "22px"
          }}
        >
          ✕
        </button>

        <div
          style={{
            width: "100%",
            height: "340px",
            backgroundColor: "#d9d9d9",
            borderRadius: "14px",
            overflow: "hidden",
            marginBottom: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative"
          }}
        >
          {vlog.videoUrl ? (
            <video src={vlog.videoUrl} controls style={{ width: "100%", height: "100%" }} />
          ) : (
            <>
              {vlog.imageUrl && (
                <img
                  src={vlog.imageUrl}
                  alt={vlog.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
              <button
                onClick={() => setPlaying(!playing)}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: playing ? "rgba(0,0,0,0.45)" : "rgba(0,0,0,0.15)",
                  border: "none",
                  color: "#ffffff",
                  fontSize: "22px",
                  fontWeight: 700
                }}
              >
                {playing ? "▶ Se reda: " + vlog.title : "▷"}
              </button>
            </>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <h2>{vlog.title}</h2>
          <button
            onClick={handleLike}
            style={{
              backgroundColor: amDatLike ? "#f59e0b" : "rgba(255,255,255,0.15)",
              color: "#ffffff",
              border: "none",
              borderRadius: "10px",
              padding: "6px 14px",
              fontSize: "18px",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <img src={likeIcon} alt="Like" />
            <span>{vlog.likes}</span>
          </button>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "13px", marginBottom: "12px" }}>
          <span>{vlog.views} views</span>
          <span>• Autor: {vlog.authorName}</span>
          <span>• Tags:</span>
          {(vlog.tags || []).map((t, idx) => (
            <span key={idx} className="tag-badge">
              {t}
            </span>
          ))}
        </div>

        <p style={{ fontSize: "14px", marginBottom: "18px" }}>{vlog.description}</p>

        <div>
          <strong>{(vlog.comments || []).length} Comments</strong>
          <form
            onSubmit={handleAddComment}
            style={{
              display: "flex",
              gap: "10px",
              borderBottom: "1.5px solid #ffffff",
              paddingBottom: "6px",
              marginTop: "10px",
              marginBottom: "12px"
            }}
          >
            <input
              type="text"
              placeholder="Leave a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#ffffff"
              }}
            />
            <button type="submit" className="btn-dark" style={{ padding: "5px 14px", fontSize: "13px" }}>
              Post
            </button>
          </form>

          {(vlog.comments || []).map((c, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
                padding: "8px 12px",
                borderRadius: "8px",
                marginBottom: "6px",
                fontSize: "13px"
              }}
            >
              <strong>{c.author}: </strong>
              <span>{c.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}