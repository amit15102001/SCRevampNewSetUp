//    

function getInputValue() {
    // Get the value of the input field with id="myInput"
    var encryptedData = document.getElementById("encryptedData").value;
    
    // Display the input value
    // document.getElementById("input1").textContent = "Your encrypted data: " + encryptedData;
  const decryptedData = decryptData(encryptedData);
  const data = encodeXmlForDisplay(decryptedData)
  displayData(data);
}

function getInputValues(){

  var data = document.getElementById("decryptionDatta").value;

  data = encryptData(data);
  displayData1(data)
 

}

document.getElementById('myForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting traditionally
    getInputValue();
});

document.getElementById('myForm2').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting traditionally
    getInputValues();
});

function encodeXmlForDisplay(xml) {
    // Encode special characters to HTML entities
    return xml.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&apos;');
}

function encryptData(text) {
    const iv = CryptoJS.enc.Utf8.parse('9aF7bE2cD4gH!jK8');
    const key = CryptoJS.enc.Utf8.parse('9aF7bE2cD4gH!jK8');
    var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(text), key, {
        keySize: 128 / 8,
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
    });
    return encrypted.toString();
}
 
      // Decryption function
      function decryptData(encryptedData) {
        const iv = CryptoJS.enc.Utf8.parse('9aF7bE2cD4gH!jK8');
        const key = CryptoJS.enc.Utf8.parse('9aF7bE2cD4gH!jK8');
        var decrypted =  CryptoJS.AES.decrypt(encryptedData, key, {
            keySize: 128 / 8,
            iv: iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });
        return decrypted.toString(CryptoJS.enc.Utf8);

      }
  
      function displayData(data) {
        // Get the div element with id "display"
        const displayDiv = document.getElementById("data");
        
        //  Set the inner HTML of the div to the data
        displayDiv.innerHTML = data;
      }

      function displayData1(data) {
        // Get the div element with id "display"
        const displayDiv = document.getElementById("data2");
        
        //  Set the inner HTML of the div to the data
        displayDiv.innerHTML = data;
      }
    
      