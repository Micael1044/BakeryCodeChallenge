import useSWR from 'swr'
import { BASE_URL } from '../utils/utils'

const fetcher = (url) => fetch(url).then((res) => res.json());


export default function useOrders () {
  const { data, isLoading } = useSWR(`${BASE_URL}/orders`, fetcher)
  return {
    orders: data?.orders ?? [],
    isLoading
  }
}