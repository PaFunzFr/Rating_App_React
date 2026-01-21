import React from "react";

const Star = ({ star, rating, hover, color, ratingClick, hoverEnter }) => {
    return (
        <span
            className='star'
            style={{color: star <= (hover || rating) ? color : 'grey'}}
            onClick={() => ratingClick(star)}
            onMouseEnter={() => hoverEnter(star)}
            onMouseLeave={() => hoverEnter(0)}
        >
            ★
        </span>
    );
}

export default Star;