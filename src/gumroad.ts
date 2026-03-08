/**
 * Run this function manually once in the Apps Script Editor 
 * to securely save your Gumroad Access Token.
 */
function setGumroadToken() {
  const token = "PASTE_YOUR_TOKEN_HERE";
  PropertiesService.getUserProperties().setProperty("GUMROAD_ACCESS_TOKEN", token);
  console.log("Token saved successfully.");
}

const Gumroad = {
  API_BASE: "https://api.gumroad.com/v2",

  getSalesByEmail: function(email) {
    const accessToken = PropertiesService.getUserProperties().getProperty("GUMROAD_ACCESS_TOKEN");
    
    if (!accessToken) {
      throw new Error("Gumroad Access Token not found. Please run setGumroadToken() in the Apps Script editor.");
    }

    const url = this.API_BASE + "/sales?access_token=" + accessToken + "&email=" + encodeURIComponent(email);
    const options = {
      method: "get",
      muteHttpExceptions: true,
    };

    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const content = response.getContentText();

    if (responseCode !== 200) {
      throw new Error("Gumroad API Error (" + responseCode + "): " + content);
    }

    const data = JSON.parse(content);
    return data.sales || [];
  }
};
