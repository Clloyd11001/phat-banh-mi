import React from 'react'
import '../styles/menus.css'

const Menu = () => {
    return (
        <main>
            <div className="animated-bg" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="column" />
                ))}
            </div>

            <div className="hero-content">
                <div id="topBar" >
                    <a href="/" style={{ marginTop: "15%" }} id="dinnerMenu"></a>

                    {/* <button id="cart-button" onClick={() => (window.location.href = '/shoppingCart')}>
						<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<circle cx="9" cy="21" r="1" />
							<circle cx="20" cy="21" r="1" />
							<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6" />
						</svg>

						<span id="cart-count">0</span>
					 */}
                </div>

                <div className="menu" style={{ marginTop: "8%" }}>
                    <div className="menu-item" data-name="Fried Chicken" data-price="14.99" data-price-id="price_fried_chicken">

                        <div className="item-name">$14.99 • Fried Chicken</div>
                        <div className="item-description">Crispy, perfectly seasoned fried chicken served with your choice of two classic sides.</div>
                        {/* <div style={{ display: "flex", justifyContent: "center" }}>
                            <img
                                src="/images/friedChicken.png"
                                alt="Fried Chicken"
                                className="item-image"
                            />
                        </div> */}
                    </div>

                    <div className="menu-item" data-name="Mac & Cheese" data-price="6.99" data-price-id="price_mac_cheese">

                        <div className="item-name">$6.99 • Mac & Cheese</div>
                        <div className="item-description">Creamy baked macaroni and cheese with a golden, cheesy crust—comfort food done right.</div>
                        {/* <div style={{ display: "flex", justifyContent: "center" }}>
                            <img
                                src="/images/macNcheese.png"
                                alt="Mac & Cheese"
                                className="item-image"
                            />
                        </div> */}

                    </div>

                    <div className="menu-item" data-name="Collard Greens" data-price="5.99" data-price-id="price_collard_greens">

                        <div className="item-name">$5.99 • Collard Greens</div>
                        <div className="item-description">Slow-simmered collard greens cooked with smoked ham hock and savory seasonings.</div>

                        {/* <div style={{ display: "flex", justifyContent: "center" }}>
                            <img
                                src="/images/greens.png"
                                alt="Collard Greens"
                                className="item-image"
                            />
                        </div> */}
                    </div>

                    <div className="menu-item" data-name="Cheesecake" data-price="15.99" data-price-id="price_pork_chops">

                        <div className="item-name">$15.99 • Cheesecake</div>
                        <div className="item-description">Rich and creamy cheesecake with a graham cracker crust, served with a berry compote.</div>
                        {/* <div style={{ display: "flex", justifyContent: "center" }}>
                            <img
                                src="/images/cheesecake.png"
                                alt="Cheesecake"
                                className="item-image"
                            />
                        </div> */}
                    </div>

                    <div className="menu-item" data-name="Chili" data-price="4.99" data-price-id="price_candied_yams">

                        <div className="item-name">$4.99 • Chili</div>
                        <div className="item-description">A hearty, spicy chili made with seasoned ground beef and kidney beans, served with cornbread.</div>

                        {/* <div style={{ display: "flex", justifyContent: "center" }}>
                            <img
                                src="/images/chili.png"
                                alt="Chili"
                                className="item-image"
                            />
                        </div> */}
                    </div>

                    <div className="menu-item" data-name="Fried Fish" data-price="2.99" data-price-id="price_cornbread">

                        <div className="item-name">$14.99 • Fried Fish</div>
                        <div className="item-description">Crispy, golden fried fish with a light, flaky texture—perfect with tartar sauce or lemon.</div>

                        {/* <div style={{ display: "flex", justifyContent: "center" }}>
                            <img
                                src="/images/friedFish.png"
                                alt="Fried Fish"
                                className="item-image"
                            />
                        </div> */}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Menu
