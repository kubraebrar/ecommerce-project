import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/header';
import { ProductsGrid } from './ProductsGrid';
import './HomePages.css';

export function HomePage({ cart ,loadCart}) {
    const [products, setProducts] = useState([]);


    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products');
            setProducts(response.data);
        }
        getHomeData();


    }, []);




    return (
        //we can only return 1 element from a component , so we use a div to wrap everything 
        <>
            <title>Ecommerce Project</title>

            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid products={products} loadCart = {loadCart} />
            </div>
        </>
    );
}