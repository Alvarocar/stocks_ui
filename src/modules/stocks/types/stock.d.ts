import type { TStockAction } from "./stockAction"
import type { TStockRating } from "./stockRaing"


export interface IStock {
  id: number
  symbol: string
  companyName: string
  action: TStockAction
  targetFrom: number
  targetTo: number
  ratingFrom: TStockRating
  ratingTo: TStockRating
  time: string
}

export interface IStockResponse {
  data: IStock[]
  next_page: number | null
  limit: number
  has_more: boolean
}

export interface IStockParams {
  search: string
  company: string
  symbol: string
  action: TStockAction | ""
  rating_from: TStockRating | ""
  rating_to: TStockRating | ""
  cursor?: number // last record ID
  limit: number
}
