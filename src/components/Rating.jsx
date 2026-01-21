import { useState } from "react";


const Rating = (props) => {

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const stars = Array.from({length: 5}, (_, i) => i + 1);

    const feedbackMessages = ['Terrible', 'Poor', 'Fair', 'Good', 'Excellent']

    return (
        <div className="rating-container">
            <h2>{props.heading}</h2>
            <div className="star">
                {stars.map((star) => (
                    <span
                        key={star}
                        className={`star ${star <= (hover || rating) ? 'active': ''}`}
                        onClick={ () => setRating(star)}
                        onMouseEnter= { () => setHover(star)}
                        onMouseLeave= { () => setHover(0)}
                    >
                        ★
                    </span>
                ))}
            </div>
            <p>{ rating > 0 && feedbackMessages[rating-1] }</p>
        </div>
    )
}

export default Rating