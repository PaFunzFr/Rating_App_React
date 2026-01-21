import React from "react";

const Star = ({ star, rating, hover, color, ratingClick, hoverEnter, showModal }) => {
    return (
        <span
            className='star'
            style={{color: star <= (hover || rating) ? color : 'grey'}}
            onClick={() => {
                ratingClick(star);
                showModal(false);
            }}
            onMouseEnter={() => hoverEnter(star)}
            onMouseLeave={() => hoverEnter(0)}
        >
            ★
        </span>
    );
}

export default Star;