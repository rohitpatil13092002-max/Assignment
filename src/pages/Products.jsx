import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFirebase } from "../context/Firebase";
const Products = () => {
  const firebase = useFirebase();
  const [pname, setPname] = useState("");
  const [price, setPrice] = useState("");
  const [pid, setPid] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await firebase.handleCreateProducts(pname, price, pid, image);
  };
  return (
    <div className="container">
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Enter a product Name</Form.Label>
          <Form.Control
            onChange={(e) => setPname(e.target.value)}
            value={pname}
            type="text"
            placeholder="Enter a product name"
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Enter a Product Id</Form.Label>
          <Form.Control
            onChange={(e) => setPid(e.target.value)}
            value={pid}
            type="text"
            placeholder="Enter a Product id"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Enter a price</Form.Label>
          <Form.Control
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            type="text"
            placeholder="Enter a Price"
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>uploade image</Form.Label>
          <Form.Control
            onChange={(e) => setImage(e.target.value)}
            value={image}
            type="text"
            placeholder="Add url of image"
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Create
        </Button>
      </Form>
    </div>
  );
};

export default Products;
