import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function SingleProduct() {
    const { id } = useParams();

    useEffect(() => {
        //  chiama via axios un endpoint e prendi i dettagli con l'id ricevuto 
    }, []);

    return (
        <>
            <h2>
                Pagina di dettaglio del prodotto con id: {id}
            </h2>
            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eligendi facilis mollitia, odit enim debitis explicabo, officiis dolor inventore eum nihil, quidem beatae eius illum laborum illo laudantium dolores magnam autem.
            </p>

            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eligendi facilis mollitia, odit enim debitis explicabo, officiis dolor inventore eum nihil, quidem beatae eius illum laborum illo laudantium dolores magnam autem.
            </p>

            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eligendi facilis mollitia, odit enim debitis explicabo, officiis dolor inventore eum nihil, quidem beatae eius illum laborum illo laudantium dolores magnam autem.
            </p>

            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eligendi facilis mollitia, odit enim debitis explicabo, officiis dolor inventore eum nihil, quidem beatae eius illum laborum illo laudantium dolores magnam autem.
            </p>

        </>
    );
}