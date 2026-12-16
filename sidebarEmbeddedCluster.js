module.exports = {
  embeddedClusterSidebar: [
    "embedded-overview",
    "embedded-using",
    "embedded-custom-host-preflights",
    "embedded-v3-migrate",
    {

      type: "category",
      label: "Install with Embedded Cluster",
      items: [
        "installing-embedded-requirements",
        "embedded-host-preflights",
        "installing-embedded",
        "installing-embedded-air-gap",
        "installing-embedded-byo-registry",
      ]
    },
    "embedded-manage-nodes",
    "updating-embedded",
    "embedded-persistent-console",
    "embedded-disaster-recovery-v3",
    "embedded-troubleshooting",
    //REFERENCE DOCS
    { type: "html", value: "<h5>Reference</h5>", defaultStyle: true },
    "embedded-config",
    "embedded-cluster-external-api",
    "template-functions",
    {
      type: "category",
      label: "Embedded Cluster Commands",
      items: [
        "embedded-cluster-completion",
        "embedded-cluster-console",
        "embedded-cluster-create-join-bundle",
        "embedded-cluster-create-upgrade-bundle",
        "embedded-cluster-enable-ha",
        "embedded-cluster-install",
        "embedded-cluster-node-join",
        "embedded-cluster-node-upgrade",
        "embedded-cluster-remove-node",
        "embedded-cluster-reset",
        "embedded-cluster-run-app-preflights",
        "embedded-cluster-shell",
        "embedded-cluster-status",
        "embedded-cluster-support-bundle",
        "embedded-cluster-upgrade",
        "embedded-cluster-version",
      ],
    },
  ],
};
