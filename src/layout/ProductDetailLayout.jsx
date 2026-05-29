import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getProductDetail } from '../redux/productSlice'

export default function ProductDetailLayout() {
  const { id } = useParams()
  const dispatch = useDispatch()
  useEffect(() => {
    if (id) {
      dispatch(getProductDetail(id));
    }
  }, [dispatch, id]);
  return null;
}
