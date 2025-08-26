import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, HardDrive, Database, Cloud, Shield, Zap } from "lucide-react";

const StorageServer = () => {
  const plans = [
    {
      name: "Storage Basic",
      description: "Temel depolama çözümü",
      price: "0",
      yearlyPrice: "0",
      popular: false,
      specs: {
        storage: "1 TB SSD",
        bandwidth: "10 TB",
        backup: "Weekly Backup",
        raid: "RAID 1",
        access: "NFS/SMB"
      },
      features: [
        "1 TB SSD Storage",
        "10 TB Monthly Transfer",
        "RAID 1 Protection",
        "NFS/SMB/FTP Access",
        "Weekly Backup",
        "Web Control Panel",
        "SSL Encryption",
        "24/7 Monitoring",
        "7/24 E-posta Desteği"
      ]
    },
    {
      name: "Storage Professional",
      description: "Kurumsal depolama",
      price: "0",
      yearlyPrice: "0",
      popular: true,
      specs: {
        storage: "5 TB SSD",
        bandwidth: "50 TB",
        backup: "Daily Backup",
        raid: "RAID 10",
        access: "Multi-Protocol"
      },
      features: [
        "5 TB SSD Storage",
        "50 TB Monthly Transfer",
        "RAID 10 Protection",
        "NFS/SMB/FTP/S3 Access",
        "Daily Backup",
        "Advanced Control Panel",
        "End-to-End Encryption",
        "High Availability",
        "24/7 Monitoring",
        "7/24 Canlı Destek",
        "Snapshot Support",
        "API Access"
      ]
    },
    {
      name: "Storage Enterprise",
      description: "Büyük ölçekli depolama",
      price: "0",
      yearlyPrice: "0",
      popular: false,
      specs: {
        storage: "20 TB SSD",
        bandwidth: "200 TB",
        backup: "Real-time Backup",
        raid: "RAID 50",
        access: "Enterprise Protocols"
      },
      features: [
        "20 TB SSD Storage",
        "200 TB Monthly Transfer",
        "RAID 50 Protection",
        "Multi-Protocol Support",
        "Real-time Replication",
        "Enterprise Control Panel",
        "Hardware Encryption",
        "99.99% SLA",
        "24/7 Priority Monitoring",
        "7/24 VIP Destek",
        "Advanced Snapshots",
        "Full API Suite",
        "Disaster Recovery",
        "Performance Analytics",
        "Custom Integration"
      ]
    }
  ];

  const features = [
    {
      icon: HardDrive,
      title: "High-Speed Storage",
      description: "Enterprise SSD diskler ile yüksek performans"
    },
    {
      icon: Database,
      title: "Multiple Protocols",
      description: "NFS, SMB, FTP, S3 API desteği"
    },
    {
      icon: Cloud,
      title: "Cloud Integration",
      description: "Hibrit bulut çözümleri"
    },
    {
      icon: Shield,
      title: "Data Protection",
      description: "RAID koruması ve şifreleme"
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Yüksek IOPS ve throughput"
    }
  ];

  const storageTypes = [
    {
      title: "Block Storage",
      description: "Raw block-level storage for databases and applications",
      features: ["iSCSI Protocol", "High IOPS", "Low Latency", "Snapshot Support"]
    },
    {
      title: "File Storage",
      description: "Network-attached storage for file sharing",
      features: ["NFS/SMB Protocols", "File Permissions", "Directory Structure", "Cross-Platform"]
    },
    {
      title: "Object Storage",
      description: "S3-compatible object storage for applications",
      features: ["REST API", "Unlimited Scalability", "Metadata Support", "Web Integration"]
    },
    {
      title: "Archive Storage",
      description: "Long-term data archival and backup storage",
      features: ["Cost Effective", "Long-term Retention", "Compliance Ready", "Automated Lifecycle"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Storage <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Server</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Güvenilir ve ölçeklenebilir depolama çözümleri. Enterprise SSD diskler, 
              RAID koruması ve çoklu protokol desteği ile verilerinizi güvende tutun.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-purple-400 mx-auto" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Storage <span className="text-purple-400">Planları</span>
            </h2>
            <p className="text-xl text-gray-300">
              İhtiyacınıza göre ölçeklenebilir depolama çözümleri
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-300 group ${
                  plan.popular ? "scale-105 border-purple-500" : "hover:scale-105"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1">
                      En Popüler
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center">
                  <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
                  <CardDescription className="text-gray-400">
                    {plan.description}
                  </CardDescription>
                  <div className="py-4">
                    <div className="text-4xl font-bold text-white mb-2">Fiyat Belirlenecek</div>
                    <div className="text-sm text-gray-400">Yakında açıklanacak</div>
                  </div>

                  {/* Specs Overview */}
                  <div className="bg-gray-800/50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="text-purple-400 font-medium">{plan.specs.storage}</div>
                    <div className="text-blue-400">{plan.specs.bandwidth}</div>
                    <div className="text-green-400">{plan.specs.raid}</div>
                    <div className="text-yellow-400">{plan.specs.backup}</div>
                    <div className="text-cyan-400">{plan.specs.access}</div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="text-gray-300 flex items-center text-sm">
                        <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                        <span className="text-xs">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full transition-all duration-200 ${
                      plan.popular
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                        : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600"
                    }`}
                  >
                    Satın Al
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Storage Types */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Depolama Türleri</h2>
            <p className="text-xl text-gray-300">
              Farklı ihtiyaçlar için özelleştirilmiş depolama çözümleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {storageTypes.map((type, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-white mb-4">{type.title}</h3>
                <p className="text-gray-300 mb-6">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center text-gray-300">
                      <Check className="w-5 h-5 text-green-400 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Teknik Özellikler</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Performance",
                items: ["Up to 100,000 IOPS", "Low Latency < 1ms", "High Throughput", "SSD Only Storage", "NVMe Interface"]
              },
              {
                title: "Reliability",
                items: ["RAID 1/10/50 Options", "Hot-Swappable Drives", "Redundant Controllers", "99.99% Uptime SLA", "Error Correction"]
              },
              {
                title: "Security",
                items: ["AES-256 Encryption", "Secure Transport", "Access Controls", "Audit Logging", "Compliance Ready"]
              },
              {
                title: "Protocols",
                items: ["NFS v3/v4", "SMB/CIFS", "iSCSI", "S3 API", "FTP/SFTP"]
              },
              {
                title: "Management",
                items: ["Web Interface", "REST API", "CLI Tools", "SNMP Monitoring", "Alert System"]
              },
              {
                title: "Backup & Recovery",
                items: ["Automated Backups", "Point-in-Time Recovery", "Cross-Region Replication", "Disaster Recovery", "Lifecycle Management"]
              }
            ].map((spec, idx) => (
              <div key={idx} className="bg-gray-900/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">{spec.title}</h3>
                <ul className="space-y-2">
                  {spec.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="text-gray-300 flex items-center text-sm">
                      <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StorageServer;