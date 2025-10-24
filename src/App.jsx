const pizzas = [
	{
		name: "Focaccia Pizza",
		description: "Bread with Italian olive oil and rosemary",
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
		description: "Tomato sauce, mozzarella, and spicy salami",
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
const MyComponent = () => {
	return (
		<div>
			<h2>Pizza Menu</h2>
			<ul>
				{pizzas.map((pizza) => (
					<li key={pizza.name}>
						<img src={pizza.image} alt={pizza.name} />
						<h3>{pizza.name}</h3>
						<p>{pizza.description}</p>
						<p>Price: ${pizza.price.toFixed(2)}</p>
					</li>
				))}
			</ul>
		</div>
	);
};

function App() {
	return (
		<div>
			<h1>Pizza</h1>
			<MyComponent />
		</div>
	);
}

export default App;
