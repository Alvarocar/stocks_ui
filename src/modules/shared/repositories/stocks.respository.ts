import type { IStockParams, IStockResponse } from "@/modules/stocks/types/stock";

class StocksRepository {
  private host: string;

  constructor(host: string) {
    this.host = host;
  }

  get(_params: Partial<IStockParams>): Promise<IStockResponse> {
    const params = new URLSearchParams();
    params.append("limit", String(_params.limit || 20));
    params.append("search", _params.search || "");
    params.append("company", _params.company || "");
    params.append("symbol", _params.symbol || "");
    params.append("action", _params.action || "");
    params.append("rating_from", _params.rating_from || "");
    params.append("rating_to", _params.rating_to || "");
    params.append("cursor", String(_params.cursor || ""));
    const query = new URLSearchParams();
    return fetch(`${this.host}/v1/stocks`).then((res) => res.json() );
  }

}

export const StocksRepositoryInstance = new StocksRepository("http://localhost:8080");