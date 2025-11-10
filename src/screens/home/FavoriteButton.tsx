import { memo, useState } from "react"

function FavoriteButton() {
  /* юзСтейт для двух состояний: в избранном, не в избранном*/
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    /* Кнопка избранного, которая при клике меняет свое состояние */
    <button 
      onClick={() => setIsFavorite(!isFavorite)}
    >
      {isFavorite ? '❤️' : '🤍'}
    </button>
  )
}

export default memo(FavoriteButton)