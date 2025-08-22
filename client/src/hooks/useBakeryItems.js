import useSWR from 'swr'
import { BASE_URL } from '../utils/utils'

const fetcher = (url) => fetch(url).then((res) => res.json());


export default function useBakeryItems () {
  const { data, isLoading } = useSWR(`${BASE_URL}/storage`, fetcher)
 
  return {
    items: data?.storage ?? [],
    isLoading
  }
}