import React, { Component } from 'react';
import { Card, Form, Button, Table, Col, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';

class VoitureSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      searchType: 'marque',
      searchValue: '',
      searchValue2: '', // For queries that need 2 parameters
      voitures: [],
      searched: false
    };
    this.handleSearchTypeChange = this.handleSearchTypeChange.bind(this);
    this.handleSearchValueChange = this.handleSearchValueChange.bind(this);
    this.handleSearchValue2Change = this.handleSearchValue2Change.bind(this);
    this.searchVoitures = this.searchVoitures.bind(this);
    this.resetSearch = this.resetSearch.bind(this);
  }

  handleSearchTypeChange(event) {
    this.setState({
      searchType: event.target.value,
      searchValue: '',
      searchValue2: '',
      voitures: [],
      searched: false
    });
  }

  handleSearchValueChange(event) {
    this.setState({ searchValue: event.target.value });
  }

  handleSearchValue2Change(event) {
    this.setState({ searchValue2: event.target.value });
  }

  searchVoitures(event) {
    event.preventDefault();
    
    const { searchType, searchValue, searchValue2 } = this.state;
    let url = '';

    // Build the appropriate API endpoint based on search type
    switch(searchType) {
      case 'marque':
        url = `http://localhost:8080/api/voitures/search/findByMarque?marque=${searchValue}`;
        break;
      case 'modele':
        url = `http://localhost:8080/api/voitures/search/findByModele?modele=${searchValue}`;
        break;
      case 'couleur':
        url = `http://localhost:8080/api/voitures/search/findByCouleur?couleur=${searchValue}`;
        break;
      case 'annee':
        url = `http://localhost:8080/api/voitures/search/findByAnnee?annee=${searchValue}`;
        break;
      case 'marqueAndModele':
        url = `http://localhost:8080/api/voitures/search/findByMarqueAndModele?marque=${searchValue}&modele=${searchValue2}`;
        break;
      case 'marqueOrCouleur':
        url = `http://localhost:8080/api/voitures/search/findByMarqueOrCouleur?marque=${searchValue}&couleur=${searchValue2}`;
        break;
      case 'marqueOrderByAnnee':
        url = `http://localhost:8080/api/voitures/search/findByMarqueOrderByAnneeAsc?marque=${searchValue}`;
        break;
      case 'marqueEndsWith':
        url = `http://localhost:8080/api/voitures/search/findByMarqueEndsWith?marque=${searchValue}`;
        break;
      default:
        url = `http://localhost:8080/api/voitures/search/findByMarque?marque=${searchValue}`;
    }

    axios.get(url, {
      withCredentials: true
    })
      .then(response => {
        // Spring Data REST returns data in _embedded.voitures
        const voitures = response.data._embedded ? response.data._embedded.voitures : [];
        this.setState({ 
          voitures: voitures,
          searched: true 
        });
      })
      .catch((error) => {
        console.error("Error - " + error);
        this.setState({ 
          voitures: [],
          searched: true 
        });
      });
  }

  resetSearch() {
    this.setState({
      searchType: 'marque',
      searchValue: '',
      searchValue2: '',
      voitures: [],
      searched: false
    });
  }

  renderSearchFields() {
    const { searchType, searchValue, searchValue2 } = this.state;

    // Queries that need 2 parameters
    const twoParamQueries = ['marqueAndModele', 'marqueOrCouleur'];

    if (twoParamQueries.includes(searchType)) {
      let label1 = '';
      let label2 = '';
      let placeholder1 = '';
      let placeholder2 = '';

      if (searchType === 'marqueAndModele') {
        label1 = 'Marque';
        label2 = 'Modele';
        placeholder1 = 'Ex: Toyota';
        placeholder2 = 'Ex: Corolla';
      } else if (searchType === 'marqueOrCouleur') {
        label1 = 'Marque';
        label2 = 'Couleur';
        placeholder1 = 'Ex: Toyota';
        placeholder2 = 'Ex: Rouge';
      }

      return (
        <>
          <Form.Group as={Col} md={5}>
            <Form.Label>{label1}</Form.Label>
            <Form.Control
              required
              type="text"
              value={searchValue}
              onChange={this.handleSearchValueChange}
              placeholder={placeholder1}
              className="bg-dark text-white"
            />
          </Form.Group>
          <Form.Group as={Col} md={5}>
            <Form.Label>{label2}</Form.Label>
            <Form.Control
              required
              type="text"
              value={searchValue2}
              onChange={this.handleSearchValue2Change}
              placeholder={placeholder2}
              className="bg-dark text-white"
            />
          </Form.Group>
        </>
      );
    } else {
      // Single parameter queries
      let label = '';
      let placeholder = '';
      let inputType = 'text';

      switch(searchType) {
        case 'marque':
          label = 'Marque';
          placeholder = 'Ex: Toyota';
          break;
        case 'modele':
          label = 'Modele';
          placeholder = 'Ex: Corolla';
          break;
        case 'couleur':
          label = 'Couleur';
          placeholder = 'Ex: Rouge';
          break;
        case 'annee':
          label = 'Année';
          placeholder = 'Ex: 2018';
          inputType = 'number';
          break;
        case 'marqueOrderByAnnee':
          label = 'Marque (trié par année)';
          placeholder = 'Ex: Toyota';
          break;
        case 'marqueEndsWith':
          label = 'Marque se termine par';
          placeholder = 'Ex: ota (pour Toyota)';
          break;
        default:
          label = 'Valeur';
          placeholder = 'Entrez une valeur';
      }

      return (
        <Form.Group as={Col} md={10}>
          <Form.Label>{label}</Form.Label>
          <Form.Control
            required
            type={inputType}
            value={searchValue}
            onChange={this.handleSearchValueChange}
            placeholder={placeholder}
            className="bg-dark text-white"
          />
        </Form.Group>
      );
    }
  }

  render() {
    return (
      <div>
        <Card className={"border border-dark bg-dark text-white"}>
          <Card.Header>
            <FontAwesomeIcon icon={faSearch} /> Rechercher des Voitures
          </Card.Header>
          <Card.Body>
            <Form onSubmit={this.searchVoitures}>
              <Row>
                <Form.Group as={Col} md={12}>
                  <Form.Label>Type de Recherche</Form.Label>
                  <Form.Control
                    as="select"
                    value={this.state.searchType}
                    onChange={this.handleSearchTypeChange}
                    className="bg-dark text-white"
                  >
                    <option value="marque">Par Marque</option>
                    <option value="modele">Par Modèle</option>
                    <option value="couleur">Par Couleur</option>
                    <option value="annee">Par Année</option>
                    <option value="marqueAndModele">Par Marque ET Modèle</option>
                    <option value="marqueOrCouleur">Par Marque OU Couleur</option>
                    <option value="marqueOrderByAnnee">Par Marque (trié par année)</option>
                    <option value="marqueEndsWith">Marque se termine par</option>
                  </Form.Control>
                </Form.Group>
              </Row>
              <Row className="mt-2">
                {this.renderSearchFields()}
                <Form.Group as={Col} md={2} className="d-flex align-items-end">
                  <Button size="sm" variant="success" type="submit" className="me-2">
                    <FontAwesomeIcon icon={faSearch} /> Chercher
                  </Button>
                  <Button size="sm" variant="secondary" onClick={this.resetSearch}>
                    <FontAwesomeIcon icon={faTimes} /> Reset
                  </Button>
                </Form.Group>
              </Row>
            </Form>
          </Card.Body>
        </Card>

        {this.state.searched && (
          <Card className={"border border-dark bg-dark text-white mt-3"}>
            <Card.Header>
              Résultats de la Recherche ({this.state.voitures.length} voiture(s) trouvée(s))
            </Card.Header>
            <Card.Body>
              <Table bordered hover striped variant="dark">
                <thead>
                  <tr>
                    <th>Marque</th>
                    <th>Modele</th>
                    <th>Couleur</th>
                    <th>Immatricule</th>
                    <th>Annee</th>
                    <th>Prix</th>
                  </tr>
                </thead>
                <tbody>
                  {this.state.voitures.length === 0 ? (
                    <tr align="center">
                      <td colSpan="6">Aucune voiture trouvée</td>
                    </tr>
                  ) : (
                    this.state.voitures.map((voiture) => (
                      <tr key={voiture.id}>
                        <td>{voiture.marque}</td>
                        <td>{voiture.modele}</td>
                        <td>{voiture.couleur}</td>
                        <td>{voiture.immatricule}</td>
                        <td>{voiture.annee}</td>
                        <td>{voiture.prix} DH</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        )}
      </div>
    );
  }
}

export default VoitureSearch;
