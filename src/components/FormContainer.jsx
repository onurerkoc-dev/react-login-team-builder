import { Form, Label, Input, FormGroup, Button } from 'reactstrap';
import { useState } from 'react';
import axios from 'axios';

const initialValues = {
  fullName: '',
  email: '',
  departman: '',
  unvan: '',
  gorevler: '',
};
export default function FormContainer({ addUser }) {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const newState = { ...formData, [name]: value };
    setFormData(newState);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    axios
      .post('https://reqres.in/api/users', formData)
      .then((response) => {
        addUser(response.data);
        setFormData(initialValues);
      })
      .catch((error) => {
        console.warn(error);
      });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label for="fullName">Ad Soyad:</Label>
        <Input
          id="fullName"
          name="fullName"
          placeholder="çalışanın tam adı ve soyadı"
          type="text"
          onChange={handleChange}
          value={formData.fullName}
        />
      </FormGroup>
      <FormGroup>
        <Label for="email">email:</Label>
        <Input
          id="email"
          name="email"
          placeholder="kurumsal email adresi"
          type="email"
          onChange={handleChange}
          value={formData.email}
        />
      </FormGroup>
      <FormGroup>
        <Label for="departman">departman:</Label>
        <Input
          id="departman"
          name="departman"
          placeholder="çalıştığı departman"
          type="text"
          onChange={handleChange}
          value={formData.departman}
        />
      </FormGroup>
      <FormGroup>
        <Label for="unvan">Ünvan:</Label>
        <Input
          id="unvan"
          name="unvan"
          placeholder="çalışanın ünvanı"
          type="text"
          onChange={handleChange}
          value={formData.unvan}
        />
      </FormGroup>
      <FormGroup>
        <Label for="gorevler">Takım içi görevleri:</Label>
        <Input
          id="gorevler"
          name="gorevler"
          placeholder="çalışanın takım içerisindeki görev listesi"
          type="textarea"
          rows="8"
          onChange={handleChange}
          value={formData.gorevler}
        />
      </FormGroup>
      <FormGroup className="text-center">
        <Button>Kaydet</Button>
      </FormGroup>
    </Form>
  );
}
