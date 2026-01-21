import { useState } from "react";
import Star from './star.jsx';

const Rating = ({
    heading = "Rate your experience",
    color="orange",
    feedbackMessages = ['Terrible', 'Poor', 'Fair', 'Good', 'Excellent']
}) => {

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const stars = Array.from({length: 5}, (_, i) => i + 1);

    return (
        <div className="rating-container">
            <h2>{heading}</h2>
            <div className="star">
                {stars.map((star) => (
                    <Star
                        key={star}
                        star={star}
                        rating={rating}
                        hover={hover}
                        color={color}
                        ratingClick={setRating}
                        hoverEnter={setHover}
                    />
                ))}
            </div>
            <p>{ rating > 0 && feedbackMessages[rating-1] }</p>
        </div>
    )
}

export default Rating