import axios from 'axios';

const url = 'YOUR_ROBLOX_API_ENDPOINT_HERE'

const postData = (data) => {
    return axios.post(url, data).then(response => response.data)
}

export default postData;