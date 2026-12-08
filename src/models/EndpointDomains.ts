export class EndpointDomains {
  public static apiNetworks = [
    {
      name: "MainNet",
      domain: "mainnet-idx.4160.nodely.dev",
      algoExplorerDomain: "algoexplorer.io",
      key: "main"
    },
    {
      name: "TestNet",
      domain: "testnet-idx.4160.nodely.dev",
      algoExplorerDomain: "testnet.algoexplorer.io",
      key: "test"
    },
    {
      name: "BetaNet",
      domain: "betanet-idx.4160.nodely.dev",
      algoExplorerDomain: "betanet.algoexplorer.io",
      key: "beta"
    },
  ];

  public static defaultNetwork = EndpointDomains.apiNetworks.find(x => x.key === "main");
  public static getNetworkForKey(key: string) { return EndpointDomains.apiNetworks.find(x => x.key === key); }
}