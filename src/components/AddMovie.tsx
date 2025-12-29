// Formulário controlado que permite ao usuário adicionar um novo filme, mantendo o estado dos campos internamente e enviando os dados para o componente pai quando o usuário clicar em adicionar. Também limpa o formulário após a submissão.

import React from "react";

type AddMovieProps = {
  onClick: (newMovie: AddMovieState) => void;
};

type AddMovieState = {
  subtitle: string;
  title: string;
  imagePath: string;
  storyline: string;
  rating: number;
  genre: string;
};

const initialState: AddMovieState = {
  subtitle: "",
  title: "",
  imagePath: "",
  storyline: "",
  rating: 0,
  genre: "action",
};

class AddMovie extends React.Component<AddMovieProps, AddMovieState> {
  constructor(props: AddMovieProps) { 
    super(props);
    this.state = initialState;
  
  }

  handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target; 
    this.setState({ [name]: name === "rating" ? Number(value) : value } as any);
    
  };

  handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault(); // evita o reload da página no submit do form
    this.props.onClick(this.state) // já esta usando aqui não precisa desestruturar no render
     this.setState(initialState); // reseta tudo

  
  } 

  render() {
   
    const { subtitle, title, imagePath, storyline, rating, genre } = this.state;

    return (
      <form data-testid="add-movie-form">
        <label data-testid="title-input-label">
          Título
          <input
            data-testid="title-input"
            type="text"
            name="title"
            value={title}
            onChange={this.handleChange}
          />
        </label>

        <label data-testid="subtitle-input-label">
          Subtítulo
          <input
            data-testid="subtitle-input"
            type="text"
            name="subtitle"
            value={subtitle}
            onChange={this.handleChange}
          />
        </label>

        <label data-testid="image-input-label">
          Imagem
          <input
            data-testid="image-input"
            type="text"
            name="imagePath"
            value={imagePath}
            onChange={this.handleChange}
          />
        </label>

        <label data-testid="storyline-input-label">
          Sinopse
          <textarea
            data-testid="storyline-input"
            name="storyline"
            value={storyline}
            onChange={this.handleChange}
          />
        </label>

        <label data-testid="rating-input-label">
          Avaliação
          <input
            data-testid="rating-input"
            type="number"
            name="rating"
            value={rating}
            onChange={this.handleChange}
          />
        </label>

        <label data-testid="genre-input-label">
          Gênero
          <select
            data-testid="genre-input"
            name="genre"
            value={genre}
            onChange={this.handleChange}
          >
            <option data-testid="genre-option" value="action">Ação</option>
            <option data-testid="genre-option" value="comedy">Comédia</option>
            <option data-testid="genre-option" value="thriller">Suspense</option>
          </select>
        </label>

        <button
          data-testid="send-button"
          type="button"
          onClick={this.handleClick}
        >
          Adicionar filme
        </button>
      </form>
    );
  }
}

export default AddMovie;
