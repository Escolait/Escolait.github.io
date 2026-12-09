# Tutoriel : Mise en place de la Haute Disponibilité (Hot-Standby) avec ISC Kea DHCP

Ce tutoriel détaille la configuration d'une architecture DHCP hautement disponible (Active/Standby) utilisant **ISC Kea** sous Linux, incluant la gestion de l'agent de contrôle et la synchronisation automatique des baux.

---

## 1\. Prérequis et Installation

- Deux serveurs Linux (ex: Ubuntu/Debian) :

  - **Serveur 1 (Principal)** : `192.168.1.20` (Nommé `server1`)

  - **Serveur 2 (Secondaire / Standby)** : `192.168.1.21` (Nommé `server2`)

- Le service Kea DHCPv4 et les paquets de hooks HA installés.

### Installation de l'Agent de Contrôle sur les deux serveurs

L'agent de contrôle (`kea-ctrl-agent`) est obligatoire pour permettre la communication par API REST entre les deux serveurs Kea.

```bash
sudo apt update
sudo apt install kea-ctrl-agent kea-dhcp4-server
```

---

## 2\. Configuration de l'Agent de Contrôle (`/etc/kea/kea-ctrl-agent.conf`)

Sur **les deux serveurs**, configurez l'agent pour qu'il écoute sur le port `8000` :

```json
{
"ControlAgent": {
    "http-host": "127.0.0.1",
    "http-port": 8000,
    "control-sockets": {
        "dhcp4": {
            "comment": "Socket pour communiquer avec le service DHCPv4",
            "socket-type": "unix",
            "socket-name": "/run/kea/kea4-ctrl-socket"
        }
    }
}
}
```

### Configuration du mot de passe de l'API (Condition Systemd)

Les versions récentes exigent un fichier de credentials non vide :

```bash
sudo bash -c 'echo -n "votre_mot_de_passe" > /etc/kea/kea-api-password'
sudo chown root:_kea /etc/kea/kea-api-password
sudo chmod 0640 /etc/kea/kea-api-password
sudo systemctl daemon-reload
sudo systemctl enable --now kea-ctrl-agent
```

---

## 3\. Configuration du Serveur Principal (`srv-dhcp-01` / `server1`)

Fichier : `/etc/kea/kea-dhcp4.conf`

```json
{
"Dhcp4": {
    "interfaces-config": {
        "interfaces": [
            "ens192"
        ]
    },
    
    "hooks-libraries": [
        {
            "library": "/usr/lib/x86_64-linux-gnu/kea/hooks/libdhcp_lease_cmds.so"
        },
        {
            "library": "/usr/lib/x86_64-linux-gnu/kea/hooks/libdhcp_ha.so",
            "parameters": {
                "high-availability": [
                    {
                        "this-server-name": "server1",
                        "mode": "hot-standby",
                        "heartbeat-delay": 3000,
                        "max-response-delay": 10000,
                        "max-unacked-clients": 0,
                        "max-ack-delay": 2000,
                        "auto-failover": true,
                        "peers": [
                            {
                                "name": "server1",
                                "url": "http://192.168.1.20:8000/",
                                "role": "primary"
                            },
                            {
                                "name": "server2",
                                "url": "http://192.168.1.21:8000/",
                                "role": "standby"
                            }
                        ]
                    }
                ]
            }
        }
    ],

    "valid-lifetime": 691200,
    "renew-timer": 345600,
    "rebind-timer": 604800,
    "authoritative": true,
    "lease-database": {
        "type": "memfile",
        "persist": true,
        "name": "/var/lib/kea/kea-leases4.csv",
        "lfc-interval": 3600
    },
    "subnet4": [
        {
            "id": 1,
            "subnet": "192.168.1.0/24",
            "pools": [
                {
                    "pool": "192.168.1.100 - 192.168.1.120"
                }
            ],
            "option-data": [
                {
                    "name": "domain-name-servers",
                    "data": "1.1.1.1"
                },
                {
                    "name": "routers",
                    "data": "192.168.1.254"
                }
            ],
            "reservations": [
                {
                    "hw-address": "fc:99:47:be:b7:f4",
                    "ip-address": "192.168.1.251",
                    "hostname": "projet-03-inet"
                }
            ]
        }
    ]
}
}
```

---

## 4\. Configuration du Serveur Secondaire (`srv-dhcp-02` / `server2`)

Fichier : `/etc/kea/kea-dhcp4.conf` (Identique au serveur 1, sauf pour le paramètre `this-server-name`) :

```json
{
"Dhcp4": {
    "interfaces-config": {
        "interfaces": [
            "ens192"
        ]
    },
    
    "hooks-libraries": [
        {
            "library": "/usr/lib/x86_64-linux-gnu/kea/hooks/libdhcp_lease_cmds.so"
        },
        {
            "library": "/usr/lib/x86_64-linux-gnu/kea/hooks/libdhcp_ha.so",
            "parameters": {
                "high-availability": [
                    {
                        "this-server-name": "server2",
                        "mode": "hot-standby",
                        "heartbeat-delay": 3000,
                        "max-response-delay": 10000,
                        "max-unacked-clients": 0,
                        "max-ack-delay": 2000,
                        "auto-failover": true,
                        "peers": [
                            {
                                "name": "server1",
                                "url": "http://192.168.1.20:8000/",
                                "role": "primary"
                            },
                            {
                                "name": "server2",
                                "url": "http://192.168.1.21:8000/",
                                "role": "standby"
                            }
                        ]
                    }
                ]
            }
        }
    ],

    "valid-lifetime": 691200,
    "renew-timer": 345600,
    "rebind-timer": 604800,
    "authoritative": true,
    "lease-database": {
        "type": "memfile",
        "persist": true,
        "name": "/var/lib/kea/kea-leases4.csv",
        "lfc-interval": 3600
    },
    "subnet4": [
        {
            "id": 1,
            "subnet": "192.168.1.0/24",
            "pools": [
                {
                    "pool": "192.168.1.100 - 192.168.1.120"
                }
            ],
            "option-data": [
                {
                    "name": "domain-name-servers",
                    "data": "1.1.1.1"
                },
                {
                    "name": "routers",
                    "data": "192.168.1.254"
                }
            ],
            "reservations": [
                {
                    "hw-address": "fc:99:47:be:b7:f4",
                    "ip-address": "192.168.1.251",
                    "hostname": "projet-03-inet"
                }
            ]
        }
    ]
}
}
```

---

## 5\. Démarrage et Validation

Redémarrez les services DHCP sur les deux serveurs :

```bash
sudo systemctl restart kea-dhcp4-server
```

Vérifiez le bon déroulement des échanges de baisers (*heartbeats*) dans les logs :

```bash
sudo journalctl -u kea-dhcp4-server -f
```

Si un message indique `COMMAND_RECEIVED Received command 'ha-heartbeat'`, la communication est fonctionnelle.