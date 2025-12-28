import type { o } from "vue-router/dist/router-CWoNjPRp.mjs"
import type { TStockAction } from "./stockAction"
import type { TStockRating } from "./stockRating"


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
  rating_to: TStockRating | ""
  cursor: number
}

export interface IStockFilterText {
  field: string
  type: 'text'
}

export interface TStockFilterList<Option = string>
{
  field: string
  type: 'list',
  options: Option[]
}

export interface IStockFiltersResponse {
  symbol: IStockFilterText
  company: IStockFilterText
  actions: TStockFilterList<TStockAction>
  ratings: TStockFilterList<TStockRating>
}