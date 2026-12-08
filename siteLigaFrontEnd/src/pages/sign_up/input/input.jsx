import "./input.css"

export default function InputNeObraznic(props) {
  const { text, image, setThing, tip, valoare } = props

  return (
    <div className="input-wrapper">
      {image && <img src={image} alt="" />}
      <input
        type={tip || "text"}
        placeholder={text}
        value={valoare}
        onChange={(e) => setThing(e.target.value)}
      />
    </div>
  )
}