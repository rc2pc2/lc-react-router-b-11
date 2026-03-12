import { useParams } from "react-router-dom";

export default function SingleContactPage() {
    const { name, surname } = useParams();

    return (
        <>
            <h3>
                Contact {name} {surname}
            </h3>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum animi commodi eius neque, delectus ut explicabo facere rem, cumque excepturi optio blanditiis sed temporibus eum suscipit, molestiae velit iure inventore.
            </p>
        </>
    );
}