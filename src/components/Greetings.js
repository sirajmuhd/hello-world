import { useParams } from "react-router-dom";

function Greetings() {
    const {name} = useParams();
    return <h1>Hello {name}</h1>
}
export default Greetings;