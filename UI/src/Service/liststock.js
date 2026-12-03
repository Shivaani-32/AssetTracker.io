import axios from "axios"

let url='http://localhost:8080/api/stocks';
const POLYGON_API_KEY = 'mpKjiyViEcxEV3WdLFXPe3obfNGj9Top'; // Replace with your actual Polygon.io API key
const BASE_URL = 'https://api.polygon.io/v2';
export async function getallstocks(){
    const response=await axios.get(`http://localhost:8080/api/stocks`);
    const stocks = response.data;

    return stocks;

}

export async function getstockByStatus(status){

    const response = await axios.get(`${url}/status/${status}`)
 
    const stockby  = response.data;
   
    return stockby;
 
 }

 export async function addStock(stock){
    let response = await axios.post(`${url}`,stock);

  
    let newStock =  response.data;
    console.log(newStock)
    return newStock;
    
}
export async function updateStock(id,status){
    console.log(status);
    //http://localhost:8080/api/stocks/status/52?action=DISAPPROVED'
    let response = await axios.put(`${url}/status/${id}?action=${status}`);

    const upstock =  response.data;

    return upstock;

}

// export async function getallstockslive(t) {
//     try {
//         const response = await axios.get(`https://api.polygon.io/v2/aggs/ticker/${t}/range/1/day/2024-08-07/2024-08-07?apiKey=mpKjiyViEcxEV3WdLFXPe3obfNGj9Top`); 
           
        
//         return response.data.results; // Adjust based on Polygon.io API response
//     } catch (error) {
//         console.error('Error fetching stock data', error);
//         throw error;
//     }
// }
// const getLastRefreshedDate = async (ticker) => {
//     try {
//         const response = await axios.get(`https://api.polygon.io/v2/aggs/ticker/${ticker}/prev`, {
//             params: {
//                 apiKey: 'mpKjiyViEcxEV3WdLFXPe3obfNGj9Top' // Replace with your actual API key
//             }
//         });

//         // Extract and format the last refreshed date
//         const lastRefreshedTimestamp = response.data.results[0]?.t;
//         if (lastRefreshedTimestamp) {
//             const lastRefreshedDate = new Date(lastRefreshedTimestamp);
//             console.log(lastRefreshedDate)
//             return lastRefreshedDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD
//         }

//         throw new Error('Last refreshed date not found');
//     } catch (error) {
//         console.error('Error fetching last refreshed date', error);
//         throw error;
//     }
// };
// export async function getallstockslive(ticker) {
    
//         // Fetch the last refreshed date
//         //const lastRefreshedDate = await getLastRefreshedDate(ticker);
//         //console.log(lastRefreshedDate)
        
//         // Construct the API URL with the last refreshed date for a 1-day range
//         //const response = await axios.get(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token='cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg'`);
//         try {
//             let token='cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg';

//             const response = await axios.get(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token=cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg`);
//             console.log('API Response:', response.data); // Debugging: Log API response
//             return response.data; // Return the response data
//         //return response.data.results; // Adjust based on Polygon.io API response
//     } catch (error) {
//         console.error('Error fetching stock data', error);
//         throw error;
//     }
// }
