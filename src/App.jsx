import { useState, useEffect } from "react";
import { Heart, Search, Star, ShoppingCart, Clock } from "lucide-react";
import "./App.css";

const pizzas = [
	{
		name: "Focaccia Pizza",
		description: "Bread with Italian olive oil and rosemary sprigs",
		price: 6.5,
		image: "/pizzas/focaccia.jpg",
	},
	{
		name: "Funghi Pizza",
		description: "Tomato sauce, mozzarella, mushrooms, and onion",
		price: 12.0,
		image: "/pizzas/funghi.jpg",
	},
	{
		name: "Margherita Pizza",
		description:
			"Tomato sauce, mozzarella, fresh basil, salt, and extra-virgin olive oil",
		price: 10.0,
		image: "/pizzas/margherita.jpg",
	},
	{
		name: "Rosciutto Pizza",
		description: "Tomato sauce, mozzarella, mushrooms, onion, and prosciutto",
		price: 15.0,
		image: "/pizzas/prosciutto.jpg",
	},
	{
		name: "Salamino Pizza",
		description: "Tomato sauce, mozzarella, and spicy salami slices",
		price: 12.5,
		image: "/pizzas/salamino.jpg",
	},
	{
		name: "Spinaci Pizza",
		description:
			"Tomato sauce, mozzarella, spinach, garlic, and ricotta cheese",
		price: 12.0,
		image: "/pizzas/spinaci.jpg",
	},
];

const Pizza = ({ pizza, isFavorite, onToggleFavorite }) => {
	return (
		<div className="pizza-card">
			<div className="pizza-image-container">
				<img src={pizza.image} alt={pizza.name} className="pizza-image" />
				<button
					className={`favorite-button ${isFavorite ? "favorited" : ""}`}
					onClick={() => onToggleFavorite(pizza.name)}
					aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
				>
					<Heart
						size={20}
						fill={isFavorite ? "currentColor" : "none"}
						strokeWidth={2.5}
					/>
				</button>
			</div>
			<div className="pizza-info">
				<h3 className="pizza-name">{pizza.name}</h3>
				<p className="pizza-description">{pizza.description}</p>
				<p className="pizza-price">${pizza.price.toFixed(2)}</p>
			</div>
		</div>
	);
};

const MyComponent = ({
	pizzas,
	searchQuery,
	showFavoritesOnly,
	favorites,
	onToggleFavorite,
}) => {
	const filteredPizzas = pizzas.filter((pizza) => {
		// Filter by search query
		const matchesSearch =
			pizza.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			pizza.description.toLowerCase().includes(searchQuery.toLowerCase());

		// Filter by favorites if enabled
		const matchesFavorites =
			!showFavoritesOnly || favorites.includes(pizza.name);

		return matchesSearch && matchesFavorites;
	});

	return (
		<div>
			<h2>Pizza Menu</h2>
			{filteredPizzas.length === 0 ? (
				<p className="no-results">
					{showFavoritesOnly
						? "No favorite pizzas found. Add some favorites to see them here!"
						: "No pizzas found matching your search."}
				</p>
			) : (
				<ul className="menu-container">
					{filteredPizzas.map((pizza) => (
						<li key={pizza.name}>
							<Pizza
								pizza={pizza}
								isFavorite={favorites.includes(pizza.name)}
								onToggleFavorite={onToggleFavorite}
							/>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

function App() {
	const [isOpen, setIsOpen] = useState(false);
	const [searchQuery, setSearchQuery] = useState("");
	const [favorites, setFavorites] = useState([]);
	const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

	useEffect(() => {
		const checkShopStatus = () => {
			const now = new Date();
			const currentHour = now.getHours();
			// Shop is open between 10 am (10) and 10 pm (22)
			setIsOpen(currentHour >= 10 && currentHour < 22);
		};

		// Check immediately
		checkShopStatus();

		// Update every minute to handle time changes
		const interval = setInterval(checkShopStatus, 60000);

		return () => clearInterval(interval);
	}, []);

	const handleToggleFavorite = (pizzaName) => {
		setFavorites((prev) =>
			prev.includes(pizzaName)
				? prev.filter((name) => name !== pizzaName)
				: [...prev, pizzaName]
		);
	};

	return (
		<div className="App">
			<h1>Archer's Pizza</h1>
			{isOpen && <p className="tagline">Authentic Italian Cuisine</p>}

			<div className="controls">
				<div className="search-container">
					<div className="search-input-wrapper">
						<Search size={20} className="search-icon" />
						<input
							type="text"
							placeholder="Search pizzas..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="search-input"
						/>
					</div>
				</div>
				<div className="favorites-controls">
					<button
						className={`favorites-toggle ${showFavoritesOnly ? "active" : ""}`}
						onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
					>
						<Star
							size={18}
							fill={showFavoritesOnly ? "currentColor" : "none"}
							strokeWidth={2.5}
						/>
						{showFavoritesOnly ? "Show All" : "Show Favorites"}
						{favorites.length > 0 && (
							<span className="favorites-count">({favorites.length})</span>
						)}
					</button>
				</div>
			</div>

			<MyComponent
				pizzas={pizzas}
				searchQuery={searchQuery}
				showFavoritesOnly={showFavoritesOnly}
				favorites={favorites}
				onToggleFavorite={handleToggleFavorite}
			/>

			<footer className="shop-footer">
				{isOpen ? (
					<>
						<p className="status-message">
							<Clock size={18} />
							We're currently open
						</p>
						<button className="order-button">
							<ShoppingCart size={18} />
							Order
						</button>
					</>
				) : (
					<p className="status-message">
						<Clock size={18} />
						Sorry, we're closed
					</p>
				)}
			</footer>
		</div>
	);
}

export default App;
