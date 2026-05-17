import { Link } from 'react-router-dom'

const Button = ({ text, className, id, href, images }) => {
    const inner = (
        <div className="cta-button group">
            <div className="bg-circle" />
            {images && images.length >= 2 ? (
                <div className="button-images" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <img src={images[0]} alt="left" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8 }} />
                    <img src={images[1]} alt="right" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8 }} />
                </div>
            ) : (
                <>
                    <p className="text">{text ?? 'Check Out The Menu'}</p>
                    <div className="arrow-wrapper">
                        <img src="/images/arrow-down.svg" alt="arrow" />
                    </div>
                </>
            )}
        </div>
    )

    if (href) {
        return (
            <Link to={href} className={`${className ?? ''} cta-wrapper`}>
                {inner}
            </Link>
        )
    }

    return (
        <button
            type="button"
            className={`${className ?? ''} cta-wrapper`}
            onClick={(e) => {
                e.preventDefault()
                const target = document.getElementById(id ?? 'counter')
                if (!target) return
                const offset = window.innerHeight * 0.15
                const top = target.getBoundingClientRect().top + window.scrollY - offset
                window.scrollTo({ top, behavior: 'smooth' })
            }}
        >
            {inner}
        </button>
    )
}

export default Button;