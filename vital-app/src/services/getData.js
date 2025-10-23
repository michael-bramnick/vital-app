import axios from 'axios';

const url = 'YOUR_API_ENDPOINT_HERE'

const getData = (previousWeeksData) => {
    return axios.post(url, previousWeeksData).then(response => response.data)
}

export default getData;