# PropTrust: Product Requirements Document (PRD)

## 1. Product Overview
**Name:** PropTrust
**Purpose:** A platform to facilitate transparent and efficient transactions between buyers and sellers of HDB flats in Singapore.
**Current Phase (MVP):** Focus exclusively on the **Buyer's Search & Analytics Experience**.

## 2. Core Features & Requirements

### 2.1. Data Ingestion & Display (HDB Resale Data)
* **Source:** Official Singapore Government Data API.
  * Endpoint: `https://data.gov.sg/api/action/datastore_search?resource_id=d_8b84c4ee58e3cfc0ece0d773c8ca6abc`
* **Functionality:** 
  * Fetch and display recent HDB resale transactions.
  * **Result Limit Control:** Provide a dropdown menu allowing the user to select the number of records displayed. 
  * **Dropdown Options:** `5`, `10`, `20`, `50`, `100`, `All`. (Note: "All" will need to handle pagination or API limits appropriately to ensure performance).

### 2.2. AI-Powered Insights & Financial Advisory (Gemini Integration)
* **Functionality:** A contextual AI assistant integrated into the search experience.
* **Capabilities:** 
  * **Location & Amenities:** Users can ask natural language questions about specific search results or general locations. AI must provide information regarding the property's surroundings (Connectivity: bus stops, MRT/LRT train stations; Amenities: supermarkets, swimming pools, parks, recreational facilities, schools).
  * **Financial & Accounting Skills:** The AI agent acts as a financial advisor. If the user provides financial information (e.g., household income, cash on hand, available CPF funds), the agent will determine affordability and advise the user on whether they can comfortably afford the specific property or if they are overstretching their finances.
* **Configuration:** 
  * The application will utilize the Gemini API. 
  * The API key will be securely stored and accessed via the `.env` variable `GEMINI_API_KEY`.

### 2.3. Community & Discussion (Disqus Integration)
* **Functionality:** Enable users to leave comments, discuss listings, or ask community questions directly on the platform.
* **Implementation:** Embed the standard Disqus widget using the provided PropTrust shortname (`proptrust.disqus.com`).

```html
<!-- Disqus Implementation Reference -->
<div id="disqus_thread"></div>
<script>
    (function() { // DON'T EDIT BELOW THIS LINE
    var d = document, s = d.createElement('script');
    s.src = 'https://proptrust.disqus.com/embed.js';
    s.setAttribute('data-timestamp', +new Date());
    (d.head || d.body).appendChild(s);
    })();
</script>
<noscript>Please enable JavaScript to view the <a href="https://disqus.com/?ref_noscript">comments powered by Disqus.</a></noscript>
```

## 3. Technical Implementation Notes
* **Environment:** The `GEMINI_API_KEY` is already defined in the `.env.example` file and will be injected securely at runtime by the platform.
* **Architecture:** We will build this using the existing workspace stack (React, Vite, Node/Express for the Gemini proxy) to ensure the API key remains secure on the server side, satisfying both modern web standards and security guardrails.
