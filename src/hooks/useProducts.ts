import { useEffect, useMemo, useState } from "react";
import type { product } from "../features/products/product.types";
import { supabase } from "../lib/supabaseClient";



const useProducts = () => {
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [products, setProducts] = useState<product[]>([]);
    const [error, setError] = useState<null | string>(null);
    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);
    const itemsPerPage = 3;
    
    useEffect(() =>{
        const handler = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);
        
        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    useEffect(() => {
        setLoading(true);
       const fetchProducts = async () => {

            const { data, error} = await supabase.from('products').select('*');

            if(error) {
                setError(error.message);
                setProducts([]);
            }else{
                const normalizedProduct = (data || []).map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    inStock: item.in_stock,
                }));
                setProducts(normalizedProduct);
            }

            setLoading(false);

       }
         fetchProducts();
    }, []);
    

    const filteredProducts = useMemo(() => {
        if(debouncedSearch.trim() === '') return products;
        return products.filter(product => 
        String(product.name).toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    }, [products, debouncedSearch]);

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const indexOfLast = page * itemsPerPage; ;
    const indexOfFirst = indexOfLast - itemsPerPage;

    const paginatedProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

    useEffect(() => {
        setPage(1);
    }, [search]);

    const nextPage = () => {
        if(page < totalPages) setPage(p => p + 1);
    }
    const prevPage = () => {
        if(page > 1) setPage(p => p - 1);
    }

    

  return { search, loading, error, setSearch, page, totalPages, paginatedProducts, nextPage, prevPage };
}

export default useProducts