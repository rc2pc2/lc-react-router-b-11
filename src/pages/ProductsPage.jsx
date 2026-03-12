import { Link } from "react-router-dom";

const products = [
    { id: 1, title: "RAM 32GB" },
    { id: 412, title: "Monitor 32 pollici" },
    { id: 66, title: "SSD 320GB" },
    { id: 12, title: "HDD 32TB" },
    { id: 4, title: "Tastiera RGB" },
    { id: 13, title: "Alimentatore 1100w" },
]

export default function ProductsPage() {
    return (
        <>
            <h3>
                Products list:
            </h3>
            <ul>
                {products.map((singleProduct) => (
                    <li key={singleProduct.id}>
                        <Link to={`/products/${singleProduct.id}`} >
                            {singleProduct.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}