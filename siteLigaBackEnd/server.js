import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const app = express()
const PORT = 5000
const JWT_SECRET = "cheie_secreta_proiect_it"

app.use(cors())
app.use(express.json())

mongoose
  .connect("mongodb://127.0.0.1:27017/vlog_it")
  .then(async () => {
    console.log("Conectat la MongoDB")
    await adaugaDateInitiale()
  })
  .catch((err) => console.log("Eroare MongoDB:", err))

// Scheme baza de date
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  username: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "user" },
  subscribers: { type: Number, default: 0 }
})

const vlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  likedBy: [{ type: String }],
  tags: [{ type: String }],
  imageUrl: { type: String, default: "" },
  videoUrl: { type: String, default: "" },
  authorId: { type: String, default: "" },
  authorName: { type: String, default: "Liga AC IT" },
  createdAtText: { type: String, default: "Astazi" },
  comments: [
    {
      author: String,
      text: String
    }
  ]
})

const User = mongoose.model("User", userSchema)
const Vlog = mongoose.model("Vlog", vlogSchema)

// Populeaza baza de date la prima pornire daca e goala
async function adaugaDateInitiale() {
  const count = await Vlog.countDocuments()
  if (count === 0) {
    await Vlog.insertMany([
      {
        title: "ASSESMENT CENTER VLOG IT #1",
        description: "Primul vlog din seria Assessment Center! Momente faine din departament.",
        views: 200,
        likes: 100,
        likedBy: [],
        tags: ["IT", "SEDINTA"],
        imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        authorName: "Liga AC IT",
        createdAtText: "2d ago",
        comments: [{ author: "Andrei", text: "Super tare vlogul!" }]
      },
      {
        title: "EVRIKA VLOG IT #2",
        description: "Episodul 2 de la evenimentul Evrika si sidequest-urile din campus.",
        views: 150,
        likes: 30,
        likedBy: [],
        tags: ["IT", "SIDEQUEST"],
        imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
        authorName: "Liga AC IT",
        createdAtText: "1d ago",
        comments: []
      },
      {
        title: "RAFFA & HAMPI VS USAIN BOLT #66",
        description: "Provocare de alergare pe pista dupa cursuri.",
        views: 1000,
        likes: 300,
        likedBy: [],
        tags: ["IT", "SPORT", "Raffa", "Hampi"],
        imageUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80",
        authorName: "Raffa & Hampi",
        createdAtText: "5h ago",
        comments: [{ author: "Vlad", text: "Forta pe alergare!" }]
      },
      {
        title: "VLOG IT DE LA WORKSHOP",
        description: "Am invatat React si Node.js impreuna cu mentorii.",
        views: 500,
        likes: 99,
        likedBy: [],
        tags: ["Workshop", "IT", "Victoria"],
        imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
        authorName: "Victoria",
        createdAtText: "12h ago",
        comments: []
      }
    ])
    console.log("Am adaugat vlogurile initiale in MongoDB")
  }
}

// Middleware verificare token JWT
function verificaAuth(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return res.status(401).json({ mesaj: "Trebuie sa fii logat!" })
  }

  const token = authHeader.split(" ")[1]
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(403).json({ mesaj: "Token invalid!" })
  }
}

// --- RUTE AUTENTIFICARE ---

app.post("/api/auth/register", async (req, res) => {
  try {
    const { fullName, phone, email, password } = req.body
    if (!fullName || !phone || !email || !password) {
      return res.status(400).json({ mesaj: "Completeaza toate campurile!" })
    }

    const emailCurat = email.trim().toLowerCase()
    const exista = await User.findOne({ email: emailCurat })
    if (exista) {
      return res.status(400).json({ mesaj: "Exista deja un cont cu acest email." })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const userNou = await User.create({
      fullName: fullName.trim(),
      username: fullName.trim().replace(/\s+/g, ""),
      phone: phone.trim(),
      email: emailCurat,
      password: hashedPassword,
      role: emailCurat.includes("admin") ? "admin" : "user"
    })

    res.status(201).json({ mesaj: "Cont creat cu succes!", userId: userNou._id })
  } catch (err) {
    res.status(500).json({ mesaj: "Eroare la inregistrare." })
  }
})

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body
    const emailCurat = (email || "").trim().toLowerCase()

    const user = await User.findOne({ email: emailCurat })
    if (!user) {
      return res.status(401).json({ mesaj: "Email sau parola gresita!" })
    }

    const parolaCorecta = await bcrypt.compare(password, user.password)
    if (!parolaCorecta) {
      return res.status(401).json({ mesaj: "Email sau parola gresita!" })
    }

    const token = jwt.sign(
      { id: user._id.toString(), role: user.role, username: user.username },
      JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.json({
      token,
      user: {
        id: user._id.toString(),
        fullName: user.fullName,
        username: user.username,
        phone: user.phone,
        email: user.email,
        role: user.role,
        subscribers: user.subscribers
      }
    })
  } catch (err) {
    res.status(500).json({ mesaj: "Eroare la autentificare." })
  }
})

// Sign in with Google
app.post("/api/auth/google", async (req, res) => {
  try {
    const emailGoogle = "vlogger.google@vlog-it.ro"
    let user = await User.findOne({ email: emailGoogle })
    if (!user) {
      const hashedPassword = await bcrypt.hash("google1234", 10)
      user = await User.create({
        fullName: "Vlogger Google IT",
        username: "VloggerGoogleIT",
        phone: "0722000111",
        email: emailGoogle,
        password: hashedPassword,
        role: "user",
        subscribers: 12
      })
    }

    const token = jwt.sign(
      { id: user._id.toString(), role: user.role, username: user.username },
      JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.json({
      token,
      user: {
        id: user._id.toString(),
        fullName: user.fullName,
        username: user.username,
        phone: user.phone,
        email: user.email,
        role: user.role,
        subscribers: user.subscribers
      }
    })
  } catch (err) {
    res.status(500).json({ mesaj: "Eroare Google Login." })
  }
})

// Forgot password
app.post("/api/auth/forgot-password", async (req, res) => {
  const emailCurat = (req.body.email || "").trim().toLowerCase()
  const user = await User.findOne({ email: emailCurat })
  if (!user) {
    return res.status(404).json({ mesaj: "Nu am gasit niciun cont cu acest email." })
  }
  res.json({ mesaj: "Link-ul de resetare a fost trimis pe email!" })
})

// Update profil
app.put("/api/auth/profile", verificaAuth, async (req, res) => {
  const { username, phone } = req.body
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { username, phone },
    { new: true }
  )
  res.json({
    id: user._id.toString(),
    fullName: user.fullName,
    username: user.username,
    phone: user.phone,
    email: user.email,
    role: user.role,
    subscribers: user.subscribers
  })
})

// --- RUTE VLOGURI & TAG-URI ---

app.get("/api/tags", async (req, res) => {
  const tags = await Vlog.distinct("tags")
  res.json(tags)
})

app.get("/api/vlogs", async (req, res) => {
  const { tags } = req.query
  let filtru = {}

  if (tags) {
    const listaTaguri = tags.split(",").map((t) => new RegExp("^" + t.trim() + "$", "i"))
    filtru.tags = { $in: listaTaguri }
  }

  const vlogs = await Vlog.find(filtru).sort({ _id: -1 })
  res.json(vlogs)
})

app.get("/api/vlogs/leaderboard", async (req, res) => {
  const topVlogs = await Vlog.find().sort({ likes: -1 }).limit(5)
  res.json(topVlogs)
})

app.post("/api/vlogs", verificaAuth, async (req, res) => {
  const { title, description, tags, imageUrl, videoUrl } = req.body
  if (!title) {
    return res.status(400).json({ mesaj: "Titlul este obligatoriu!" })
  }

  const vlogNou = await Vlog.create({
    title,
    description: description || "",
    tags: tags && tags.length > 0 ? tags : ["IT"],
    imageUrl: imageUrl || "",
    videoUrl: videoUrl || "",
    authorId: req.user.id,
    authorName: req.user.username,
    views: 1,
    likes: 0,
    likedBy: [],
    comments: []
  })

  res.status(201).json(vlogNou)
})

app.patch("/api/vlogs/:id/like", verificaAuth, async (req, res) => {
  const vlog = await Vlog.findById(req.params.id)
  if (!vlog) {
    return res.status(404).json({ mesaj: "Vlog negasit." })
  }

  const userId = req.user.id
  const aDatDejaLike = vlog.likedBy.includes(userId)

  if (aDatDejaLike) {
    vlog.likedBy = vlog.likedBy.filter((id) => id !== userId)
    vlog.likes = Math.max(0, vlog.likes - 1)
  } else {
    vlog.likedBy.push(userId)
    vlog.likes = vlog.likes + 1
  }

  await vlog.save()
  res.json(vlog)
})

app.patch("/api/vlogs/:id/view", async (req, res) => {
  const vlog = await Vlog.findByIdAndUpdate(
    req.params.id,
    { $inc: { views: 1 } },
    { new: true }
  )
  res.json(vlog)
})

app.post("/api/vlogs/:id/comment", async (req, res) => {
  const { author, text } = req.body
  const vlog = await Vlog.findById(req.params.id)
  if (!vlog) {
    return res.status(404).json({ mesaj: "Vlog negasit." })
  }

  vlog.comments.push({ author: author || "Vizitator", text })
  await vlog.save()
  res.json(vlog)
})

app.put("/api/vlogs/:id", verificaAuth, async (req, res) => {
  const vlog = await Vlog.findById(req.params.id)
  if (!vlog) {
    return res.status(404).json({ mesaj: "Vlog negasit." })
  }

  if (vlog.authorId !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ mesaj: "Nu ai voie sa editezi aceasta postare!" })
  }

  vlog.title = req.body.title || vlog.title
  vlog.description = req.body.description !== undefined ? req.body.description : vlog.description
  vlog.tags = req.body.tags || vlog.tags

  await vlog.save()
  res.json(vlog)
})

app.delete("/api/vlogs/:id", verificaAuth, async (req, res) => {
  const vlog = await Vlog.findById(req.params.id)
  if (!vlog) {
    return res.status(404).json({ mesaj: "Vlog negasit." })
  }

  if (vlog.authorId !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ mesaj: "Nu ai voie sa stergi aceasta postare!" })
  }

  await vlog.deleteOne()
  res.json({ mesaj: "Vlog sters!" })
})

app.listen(PORT, () => {
  console.log("Serverul ruleaza pe http://localhost:" + PORT)
})