import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import PokemonList from "../PokemonList";
import * as api from "@/services/pokemonApi";

jest.mock("@/services/pokemonApi");

const mockedGetPokemonList = api.getPokemonList as jest.Mock;
const mockedGetPokemon = api.getPokemon as jest.Mock;

const fakeList = Array.from({ length: 10 }).map((_, i) => ({
  name: `pokemon-${i}`,
  url: `url-${i}`,
}));

const fakePokemon = (i: number) => ({
  id: i,
  name: `pokemon-${i}`,
  sprites: {
    other: { "official-artwork": { front_default: `image-${i}.png` } },
  },
  abilities: [],
});

describe("PokemonList", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("displays 10 Pokemon with name and image", async () => {
    mockedGetPokemonList.mockResolvedValue(fakeList);
    mockedGetPokemon.mockImplementation((name: string) => {
      const index = Number(name.split("-")[1]);
      return Promise.resolve(fakePokemon(index));
    });

    render(<PokemonList />);

    await waitFor(() => {
      expect(screen.getAllByRole("img").length).toBe(10);
    });

    fakeList.forEach((p) => {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    });
  });

  test("navigates using next and previous buttons", async () => {
    mockedGetPokemonList.mockResolvedValue(fakeList);
    mockedGetPokemon.mockImplementation((name: string) => {
      const index = Number(name.split("-")[1]);
      return Promise.resolve(fakePokemon(index));
    });

    render(<PokemonList />);

    const nextBtn = screen.getByText("Next");
    const prevBtn = screen.getByText("Previous");

    expect(prevBtn).toBeDisabled();

    fireEvent.click(nextBtn);

    await waitFor(() => {
      expect(mockedGetPokemonList).toHaveBeenCalledWith(10, 10);
    });

    expect(prevBtn).not.toBeDisabled();
  });
});
