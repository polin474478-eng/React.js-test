function ProductList(){
    const products = [
        {id: 1, name: "Laptop", price:  999.99},
        {id: 2, name: "Smart Phone", price: 679.78},
        {id: 3, name: "Tablet" , price: 378.88},
    ];
    return (
        <>
        <h2>Product List</h2>
        <table border={1} cellPadding={5} cellSpacing={0}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Product Name</th>
                    <th>Price</th>
                </tr>
            </thead>
            <tbody>
                {products.map((product) => (
                    <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>{product.name}</td>
                        <td>${product.price.toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>
    )
}
export default ProductList;