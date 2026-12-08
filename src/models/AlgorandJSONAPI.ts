import { EndpointDomains } from "@/models/EndpointDomains";

export class AlgorandJSONAPI {

  private static defaultLimit: number = 1000;

  public static async getTransactions(identifier: string, network: { domain: string }) {

    if (identifier.length == 58) {
      return AlgorandJSONAPI.getTransactionsForAccountID(identifier, network);
    } else if (identifier.length >= 6) {
      return AlgorandJSONAPI.getTransactionsForAssetID(identifier, network);
    }
  }

  public static async getTransactionsForAccountID(accountID: string, network: { domain: string }) {
    const requestURL = `https://${network.domain}/v2/accounts/${accountID}/transactions?limit=${this.defaultLimit}`;
    return AlgorandJSONAPI.fetchTransactions(requestURL);
  }


  public static async getTransactionsForAssetID(assetID: string, network: { domain: string }) {
    const requestURL = `https://${network.domain}/v2/assets/${assetID}/transactions?limit=${this.defaultLimit}`;
    return AlgorandJSONAPI.fetchTransactions(requestURL);
  }

  private static async fetchTransactions(requestURL: string) {
    const response = await fetch(requestURL, {
      method: "GET",
      headers: { accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Algorand Indexer request failed (${response.status} ${response.statusText}).`);
    }

    const jsonData = await response.json();
    if (!Array.isArray(jsonData.transactions)) {
      throw new Error("Algorand Indexer returned an invalid transactions response.");
    }

    return jsonData.transactions;
  }
}