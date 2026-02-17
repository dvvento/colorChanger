import React, { useState } from 'react'

export const ColorChanger = () => {
  const [color, setColor] = useState("");
  return (
    <div>
        <h2 style={{color: color}}>
          hiii
        </h2>
        <button style={{
          backgroundColor: "red",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius:"5px",
          cursor:"pointer",
          transition:"0.3s"
        }}
        onMouseEnter={e =>e.target.style.backgroundColor=
        "darkred"
        }
        onMouseLeave={e =>e.target.style.backgroundColor =
          "red"
        }
         onClick={()=> setColor("red")}>Red</button>
        <button style={{
          backgroundColor: "green",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius:"5px",
          cursor:"pointer",
          transition:"0.3s"
        }}
        onMouseEnter={e =>e.target.style.backgroundColor=
        "darkgreen"
        }
        onMouseLeave={e =>e.target.style.backgroundColor =
          "green"
        } onClick={()=> setColor("green")}>Green</button>
        <button style={{
          backgroundColor: "blue",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius:"5px",
          cursor:"pointer",
          transition:"0.3s"
        }}
        onMouseEnter={e =>e.target.style.backgroundColor=
        "darkblue"
        }
        onMouseLeave={e =>e.target.style.backgroundColor =
          "blue"
        } onClick={()=> setColor("blue")}>Blue</button>
    </div>
  )
}
