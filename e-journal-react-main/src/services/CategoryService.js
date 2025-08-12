import { ourAxios } from './Helper'

const loadAllCategories=()=> {

    return ourAxios.get('/api/categories/').then(response=> {
        return response.data
    })
   
}

export default loadAllCategories
