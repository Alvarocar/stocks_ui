import type { IStock, IStockFiltersResponse, IStockParams, IStockResponse } from "@/modules/stocks/types/stock";

class StocksRepository {
  private host: string;

  constructor(host: string) {
    this.host = host;
  }

  get(_params: Partial<IStockParams>): Promise<IStockResponse> {
    const params = new URLSearchParams();

    Object.entries(_params).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        params.append(key, String(value));
      }
    });

    const query = new URL(`${this.host}/v1/stocks?${params.toString()}`);
    return fetch(query.toString()).then((res) => res.json() );
  }

  getFilters(): Promise<IStockFiltersResponse> {
    const query = new URL(`${this.host}/v1/stocks/filters`);
    return fetch(query.toString()).then((res) => res.json() );
  }

  getOne(ticker: string): Promise<IStock> {
    const query = new URL(`${this.host}/v1/stocks/${ticker}`);
    return fetch(query.toString()).then((res) => res.json() );
  }

  getRecommendations(): Promise<IStock[]> {
    const query = new URL(`${this.host}/v1/stocks/recommendations`);
    return fetch(query.toString()).then((res) => res.json() );
  }
}

export const StocksRepositoryInstance = new StocksRepository("http://localhost:8080");