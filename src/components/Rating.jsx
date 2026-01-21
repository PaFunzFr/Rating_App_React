import { useState } from "react";
import Star from './star.jsx';
import Modal from './modal.jsx';
import Button from './button.jsx'

const Rating = ({
    heading = "Rate your experience",
    color="orange",
    feedbackMessages = ['Terrible', 'Poor', 'Fair', 'Good', 'Excellent']
}) => {

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const stars = Array.from({length: 5}, (_, i) => i + 1);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        if (rating > 0) {
            setSubmitted(true);
        }
    };

    const closeModal = () => {
        setSubmitted(false);
        setRating(0);
        setHover(0);
    }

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
                        showModal={setSubmitted}
                    />
                ))}
            </div>
            <p>{ rating > 0 && feedbackMessages[rating-1] }</p>
            {/* <button
                className="submit-btn"
                onClick={handleSubmit}
                disabled={ rating === 0}
            >
                Submit
            </button> */}

            <Button className="submit-btn" disabled={rating === 0} onClick={handleSubmit}>Submit</Button>

            {/* Modal */}
            <Modal isOpen={submitted} onClose={closeModal} rating={rating}/>
        </div>
    )
}

export default Rating