import React, { Component } from 'react';
import { Card, Form, Button, Col, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faUndo, faPlusSquare, faEdit } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import MyToast from './MyToast';

class Voiture extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: '',
      marque: '',
      modele: '',
      couleur: '',
      immatricule: '',
      annee: '',
      prix: '',
      show: false
    };
    this.voitureChange = this.voitureChange.bind(this);
    this.submitVoiture = this.submitVoiture.bind(this);
  }

  componentDidMount() {
    const voitureId = window.location.pathname.split('/')[2];
    if (voitureId) {
      this.findVoitureById(voitureId);
    }
  }

  findVoitureById = (voitureId) => {
    axios.get("http://localhost:8080/voitures/" + voitureId, {
      withCredentials: true
    })
      .then(response => {
        if (response.data != null) {
          this.setState({
            id: response.data.id,
            marque: response.data.marque,
            modele: response.data.modele,
            couleur: response.data.couleur,
            immatricule: response.data.immatricule,
            annee: response.data.annee,
            prix: response.data.prix
          });
        }
      })
      .catch((error) => {
        console.error("Error - " + error);
      });
  };

  resetVoiture = () => {
    this.setState(() => ({
      id: '',
      marque: '',
      modele: '',
      couleur: '',
      immatricule: '',
      annee: '',
      prix: ''
    }));
  };

  submitVoiture = event => {
    event.preventDefault();

    const voiture = {
      marque: this.state.marque,
      modele: this.state.modele,
      couleur: this.state.couleur,
      immatricule: this.state.immatricule,
      annee: this.state.annee,
      prix: this.state.prix
    };

    if (this.state.id) {
      // Update existing voiture
      axios.put("http://localhost:8080/voitures/" + this.state.id, voiture, {
        withCredentials: true
      })
        .then(response => {
          if (response.data != null) {
            this.setState({ "show": true });
            setTimeout(() => this.setState({ "show": false }), 3000);
            setTimeout(() => this.voitureListe(), 3000);
          } else {
            this.setState({ "show": false });
          }
        })
        .catch((error) => {
          console.error("Error - " + error);
        });
    } else {
      // Create new voiture
      axios.post("http://localhost:8080/voitures", voiture, {
        withCredentials: true
      })
        .then(response => {
          if (response.data != null) {
            this.setState({ "show": true });
            setTimeout(() => this.setState({ "show": false }), 3000);
          } else {
            this.setState({ "show": false });
          }
        })
        .catch((error) => {
          console.error("Error - " + error);
        });
    }

    this.setState({
      id: '',
      marque: '',
      modele: '',
      couleur: '',
      immatricule: '',
      annee: '',
      prix: ''
    });
  };

  voitureChange = event => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  voitureListe = () => {
    return window.location = "/list";
  };

  render() {
    const { marque, modele, couleur, immatricule, annee, prix } = this.state;

    return (
      <div>
        <div style={{ "display": this.state.show ? "block" : "none" }}>
          <MyToast children={{ show: this.state.show, message: "Voiture sauvegardée avec succès.", type: "success" }} />
        </div>
        <Card className={"border border-dark bg-dark text-white"}>
          <Card.Header>
            <FontAwesomeIcon icon={this.state.id ? faEdit : faPlusSquare} />{" "}
            {this.state.id ? "Modifier Voiture" : "Ajouter Voiture"}
          </Card.Header>
          <Form onReset={this.resetVoiture} onSubmit={this.submitVoiture} id="VoitureFormId">
            <Card.Body>
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridMarque">
                  <Form.Label>Marque</Form.Label>
                  <Form.Control
                    required
                    autoComplete="off"
                    type="text"
                    name="marque"
                    value={marque}
                    onChange={this.voitureChange}
                    className={"bg-dark text-white"}
                    placeholder="Entrez Marque Voiture"
                  />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridModele">
                  <Form.Label>Modele</Form.Label>
                  <Form.Control
                    required
                    autoComplete="off"
                    type="text"
                    name="modele"
                    value={modele}
                    onChange={this.voitureChange}
                    className={"bg-dark text-white"}
                    placeholder="Entrez Modele Voiture"
                  />
                </Form.Group>
              </Row>
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridCouleur">
                  <Form.Label>Couleur</Form.Label>
                  <Form.Control
                    required
                    autoComplete="off"
                    type="text"
                    name="couleur"
                    value={couleur}
                    onChange={this.voitureChange}
                    className={"bg-dark text-white"}
                    placeholder="Entrez Couleur"
                  />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridImmatricule">
                  <Form.Label>Immatricule</Form.Label>
                  <Form.Control
                    required
                    autoComplete="off"
                    type="text"
                    name="immatricule"
                    value={immatricule}
                    onChange={this.voitureChange}
                    className={"bg-dark text-white"}
                    placeholder="Entrez Immatricule"
                  />
                </Form.Group>
              </Row>
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridAnnee">
                  <Form.Label>Année</Form.Label>
                  <Form.Control
                    required
                    autoComplete="off"
                    type="number"
                    name="annee"
                    value={annee}
                    onChange={this.voitureChange}
                    className={"bg-dark text-white"}
                    placeholder="Entrez Année"
                  />
                </Form.Group>
                <Form.Group as={Col} controlId="formGridPrix">
                  <Form.Label>Prix</Form.Label>
                  <Form.Control
                    required
                    autoComplete="off"
                    type="number"
                    name="prix"
                    value={prix}
                    onChange={this.voitureChange}
                    className={"bg-dark text-white"}
                    placeholder="Entrez Prix"
                  />
                </Form.Group>
              </Row>
            </Card.Body>
            <Card.Footer style={{ "textAlign": "right" }}>
              <Button size="sm" variant="success" type="submit">
                <FontAwesomeIcon icon={faSave} /> {this.state.id ? "Modifier" : "Sauvegarder"}
              </Button>{' '}
              <Button size="sm" variant="info" type="reset">
                <FontAwesomeIcon icon={faUndo} /> Reset
              </Button>
            </Card.Footer>
          </Form>
        </Card>
      </div>
    );
  }
}

export default Voiture;
