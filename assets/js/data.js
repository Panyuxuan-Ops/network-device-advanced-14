/* 课程数据：14 集 · 4 单元 · 42 道随堂题
   每集一条：命题 / 反证 / 出处 / 3 条拆解 / 3 条要点 / 3 道单选。 */
window.COURSE_DATA = {
  units: [
    { id: 1, no: "01", name: "二层隔离与防环", en: "LAYER-2", range: "EP01 – EP04",
      desc: "VLAN 隔开 ARP，STP 把环剪成一棵树，RSTP 用握手换时间，MSTP 按实例分树。", tags: ["VLAN","STP","RSTP","MSTP"] },
    { id: 2, no: "02", name: "QinQ", en: "QINQ", range: "EP05 – EP06",
      desc: "运营商内网只认外层标签：基本 QinQ 一个客户一个外层，灵活 QinQ 按内层挑外层。", tags: ["S-VLAN","C-VLAN","灵活 QinQ"] },
    { id: 3, no: "03", name: "VRRP", en: "VRRP", range: "EP07 – EP09",
      desc: "两台路由器租用一个网关地址，优先级定谁当主，track 定上行断了谁让位。", tags: ["VRID","优先级","track"] },
    { id: 4, no: "04", name: "路由互引", en: "ROUTING", range: "EP10 – EP14",
      desc: "L1 靠 ATT 缺省出区，OSPF 引入静态变 Type-5，DIS 用 CSNP 对齐 LSDB，双向重分布才互通，tag 挡回灌。", tags: ["IS-IS","OSPF","重分布"] }
  ],
  episodes: [
    { id: "01", no: "EP01", unit: 1, title: "VLAN 之间，ARP 过不去", grade: "A", video: "1.mp4", duration: "03:57",
      theorem: "分属不同 VLAN 的两台 PC，即使 IP 同网段、掩码相同，也无法完成 ARP，所以不能通信。",
      counter: "PC2 的接入端口 VLAN 20 → VLAN 10，立刻通。",
      source: "3.1.1 实训任务一：RSTP 的缺陷验证（配置要求 1–3）",
      tags: ["VLAN","ARP","Trunk"],
      guide: [
        "四台交换机、四台 PC：物流部 VLAN 10（10.0.10.0/24），财务部 VLAN 20（10.0.20.0/24）。",
        "ARP 请求是广播，只在同一个 VLAN 内泛洪；出了 VLAN 边界就没人收得到。",
        "PC1 与 PC4 同在 VLAN 10，能通；PC1 与 PC2 跨 VLAN，学不到对方 MAC。"
      ],
      takeaways: [
        "VLAN 是二层广播域的边界，ARP 广播不会跨 VLAN。",
        "IP 同网段只说明三层可行，不代表二层可达。",
        "S4 只改了端口的 VLAN 归属，IP、线、掩码都没动。"
      ],
      quiz: [
        { q: "分属不同 VLAN 的两台 PC，IP 同网段、掩码相同，为什么不能通信？",
          options: ["ARP 广播只在各自 VLAN 内泛洪，学不到对方 MAC","IP 地址不够用","交换机不支持 ARP","掩码必须改成 /16"],
          answer: 0, explain: "VLAN 隔开了广播域，ARP 请求到不了对端 VLAN，自然学不到 MAC。" },
        { q: "本集 S4 唯一改动的条件是什么？",
          options: ["PC2 的 IP 地址","PC2 接入端口的 VLAN 归属（20 → 10）","PC1 的掩码","网关地址"],
          answer: 1, explain: "只把 PC2 的接入端口从 VLAN 20 划到 VLAN 10，其余都没变。" },
        { q: "“IP 同网段”在三层意味着什么？",
          options: ["两层可以直接互通","只说明三层可达，不代表二层可达","会自动分配 MAC","不需要网关也能跨 VLAN"],
          answer: 1, explain: "同网段是三层的判断条件；二层能不能通，看的是在不在同一个广播域。" }
      ]
    },
    { id: "02", no: "EP02", unit: 1, title: "把环剪成一棵树", grade: "A", video: "2.mp4", duration: "03:56",
      theorem: "在单环拓扑中，STP 按 根桥ID→根路径开销→发送者桥ID→端口ID 逐级比较，把唯一多余端口置 Discarding，使任意两接入端口间路径唯一。",
      counter: "LSW4 优先级 32768 → 0，阻塞点迁移。",
      source: "3.1.1 图 11",
      tags: ["STP","根桥","Discarding"],
      guide: [
        "四台交换机连成一个环，任意两台之间都有两条路；多余的那条必须被挡住。",
        "先比桥ID选出根桥，每台非根交换机选一个根端口，每个网段再选指定端口。",
        "比较顺序固定：根桥ID → 根路径开销 → 发送者桥ID → 端口ID，谁小谁赢。"
      ],
      takeaways: [
        "STP 用固定的比较顺序选根、选端口，把环剪成一棵无环的树。",
        "多余的端口被置为 Discarding，不转发。",
        "改一台交换机的优先级，根桥就会变，阻塞点跟着搬。"
      ],
      quiz: [
        { q: "STP 选根桥时比较的是什么？",
          options: ["接口带宽","桥ID（优先级 + MAC），越小越优先","接口数量","运行时间"],
          answer: 1, explain: "桥ID 由优先级和 MAC 组成，数值小的成为根桥。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["关闭 LSW2 的端口","LSW4 的优先级 32768 → 0","拔掉一根链路","修改 VLAN"],
          answer: 1, explain: "把 LSW4 的优先级改成 0，它桥ID最小，抢到根桥。" },
        { q: "被挡住的多余端口处于什么状态？",
          options: ["Forwarding","Learning","Discarding","Listening"],
          answer: 2, explain: "多余端口置为 Discarding，不转发，避免环路。" }
      ]
    },
    { id: "03", no: "EP03", unit: 1, title: "不等定时器，先握手", grade: "A", video: "3.mp4", duration: "03:56",
      theorem: "RSTP 用 Proposal/Agreement 逐跳握手把指定端口推进 Forwarding，不依赖 STP 的转发延迟定时器；已同步的 Alternate 端口在上游故障时立即转根端口。",
      counter: "断 LSW3–LSW4，Alternate 立即转根端口。",
      source: "3.1.1 配置要求 6（断开 LSW3–LSW4，测试 PC2–PC3 连通性）",
      tags: ["RSTP","P/A","Alternate"],
      guide: [
        "STP 换端口状态要等 Forward Delay：先等 15 秒，再等 15 秒。",
        "RSTP：上游发 Proposal，下游回 Agreement，根端口立刻进 Forwarding，再向下游发 Proposal。",
        "Alternate 端口随时待命；上游一断，它立即变成根端口。"
      ],
      takeaways: [
        "RSTP 用逐跳握手取代定时器等待，收敛快得多。",
        "Alternate 端口在上游故障时立即转根端口，直接进 Forwarding。",
        "RSTP 只解决快慢，所有 VLAN 仍共用一棵树。"
      ],
      quiz: [
        { q: "RSTP 用哪一对报文推进端口状态？",
          options: ["Hello / Keepalive","Proposal / Agreement","SYN / ACK","LSP / CSNP"],
          answer: 1, explain: "上游指定端口发 Proposal，下游根端口回 Agreement。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["改优先级","断 LSW3–LSW4 之间的链路","换根桥","关闭 STP"],
          answer: 1, explain: "只断开 LSW3–LSW4 一条链路。" },
        { q: "Alternate 端口在上游故障时的动作是什么？",
          options: ["保持不变","立即转成根端口","自动丢包","变成 Discarding"],
          answer: 1, explain: "已同步的 Alternate 端口立即转根端口，不等定时器。" }
      ]
    },
    { id: "04", no: "EP04", unit: 1, title: "多实例，先同一个域", grade: "A", video: "4.mp4", duration: "03:55",
      theorem: "region-name、revision-level、VLAN-实例映射三者一致的交换机属同一 MST 域；域内每实例独立算树，VLAN10/20 走 MST1，VLAN30 走 MST2，同一 Trunk 对不同 VLAN 状态不同。",
      counter: "LSW4 的 revision-level 0 → 1，域裂，分流消失。",
      source: "3.1.2 实训任务二：MSTP 的配置练习",
      tags: ["MSTP","MST域","实例"],
      guide: [
        "三个 VLAN：10、20、30，分别属于三个部门；一条树只能留一条活路。",
        "MST 域 = 域名 + 版本号 + VLAN 与实例的映射，三样都要一致。",
        "实例 1 管 VLAN 10/20（根 LSW1），实例 2 管 VLAN 30（根 LSW2）；同一 Trunk 对不同 VLAN 状态不同。"
      ],
      takeaways: [
        "MSTP 先要同一个域：域名、版本、映射三样一致。",
        "每个实例独立算树，可以各选各的根，两条上行同时承载。",
        "版本号一变，域就裂开，VLAN 映射全部失效。"
      ],
      quiz: [
        { q: "同一 MST 域要求哪些一致？",
          options: ["只需域名一致","region-name、revision-level、VLAN-实例映射三者一致","只需 MAC 相邻","只需端口数相同"],
          answer: 1, explain: "三样都一致才属于同一个 MST 域。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["LSW4 的 revision-level 0 → 1","关闭 LSW1","改 VIP","改 OSPF area"],
          answer: 0, explain: "只把 LSW4 的 revision-level 改成 1，域就裂开。" },
        { q: "本集里实例 1 管哪些 VLAN？",
          options: ["VLAN 30","VLAN 10 和 20","VLAN 100","VLAN 1"],
          answer: 1, explain: "实例 1 管 VLAN 10、20，实例 2 管 VLAN 30。" }
      ]
    },
    { id: "05", no: "EP05", unit: 2, title: "骨干只看最外层", grade: "A", video: "5.mp4", duration: "03:56",
      theorem: "用户报文入运营商网后打外层 S-VLAN，骨干只依据外层转发，内层 C-VLAN 原样保留、不参与骨干决策。",
      counter: "客户 B 的外层 VLAN 200 → 100，两家广播域串了。",
      source: "2.3.1 实训任务一：基本 QinQ 的配置",
      tags: ["QinQ","S-VLAN","C-VLAN"],
      guide: [
        "客户有自己的 VLAN 10/20，运营商骨干也有自己的 VLAN 号。",
        "入口设备在客户报文外面再套一层外层标签（S-VLAN）；骨干只读外层，内层原样保留。",
        "外层不同 = 两条独立通道；外层相同 = 同一个广播域。"
      ],
      takeaways: [
        "外层是运营商的号，内层是客户的号。",
        "骨干只依据外层转发，内层不参与骨干决策。",
        "两家客户外层一撞，内层再分明也拦不住串域。"
      ],
      quiz: [
        { q: "QinQ 里，骨干决定转发时看哪一层？",
          options: ["内层 C-VLAN","外层 S-VLAN","IP 地址","MAC 地址"],
          answer: 1, explain: "骨干只依据外层 S-VLAN 转发。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["改客户 IP","把客户 B 的外层 VLAN 200 改成 100","关闭 Trunk","改 VRID"],
          answer: 1, explain: "外层改成相同后，两家客户在骨干上成为同一个广播域。" },
        { q: "外层相同的后果是什么？",
          options: ["两条独立通道","同一个外层广播域，可能串","自动隔离","提高带宽"],
          answer: 1, explain: "外层相同，两家客户就被当成同一条通道。" }
      ]
    },
    { id: "06", no: "EP06", unit: 2, title: "按内层，选外层", grade: "A", video: "6.mp4", duration: "03:50",
      theorem: "灵活 QinQ 按内层 C-VLAN 选外层 S-VLAN；同一物理口内层不同则外层不同，骨干分路径。",
      counter: "策略“内层 20 → 外层 200”改成“内层 20 → 外层 100”，分流消失。",
      source: "2.3.2 实训任务二：灵活 QinQ 的配置",
      tags: ["灵活QinQ","内层","外层"],
      guide: [
        "基本 QinQ 一个客户一个外层号；灵活 QinQ 在同一个物理口上，按内层挑外层。",
        "这需要一张策略表：内层 VLAN → 外层 VLAN。",
        "策略不变，骨干的分路就成立；改一条映射，两条业务就挤到一起。"
      ],
      takeaways: [
        "灵活 QinQ 的关键是一张“内层 → 外层”的映射表。",
        "同一物理口，内层不同则外层不同，骨干才能分路径。",
        "改一条映射，分流就消失。"
      ],
      quiz: [
        { q: "灵活 QinQ 依据什么选外层？",
          options: ["目的 IP","内层 C-VLAN","源 MAC","端口号"],
          answer: 1, explain: "按内层 C-VLAN 选外层 S-VLAN。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["删除 VLAN 20","把内层 20 的外层从 200 改成 100","改 Trunk","改 IP"],
          answer: 1, explain: "只是把一条映射改掉，两条业务就合流。" },
        { q: "“同一物理口”在本集指什么？",
          options: ["多个设备共用一根线","同一接口上按内层不同打不同外层","同一 VLAN 多个端口","同一 IP 多台主机"],
          answer: 1, explain: "同一接口按内层 C-VLAN 选外层 S-VLAN。" }
      ]
    },
    { id: "07", no: "EP07", unit: 3, title: "两台路由器，共用一个网关", grade: "A", video: "7.mp4", duration: "03:58",
      theorem: "AR1、AR2 以 VRID 30 共用 VIP 10.0.30.254，PC 网关只填 VIP；Master 周期通告，Backup 在 Master_Down_Interval 内收不到即接任。",
      counter: "AR2 的 VRID 30 → 20，断链后无人接任。",
      source: "3.2.2 实训任务二：主备备份的配置练习",
      tags: ["VRRP","VRID","VIP"],
      guide: [
        "两台路由器 AR1、AR2 都接 LSW1，都连 AR3；PC 的网关只能写一个地址。",
        "这个网关不是任何一台路由器的接口地址，而是虚拟地址 10.0.30.254，属于备份组 VRID 30。",
        "Master 周期发通告；Backup 在 Master_Down_Interval 内收不到即接任，VIP 跟着走。"
      ],
      takeaways: [
        "网关地址属于备份组，不属于某台设备。",
        "Master 周期通告，Backup 超时收不到即接任。",
        "组号（VRID）必须一致，不然没人认领 VIP。"
      ],
      quiz: [
        { q: "本集里 PC 的网关填什么地址？",
          options: ["AR1 的接口地址","AR2 的接口地址","虚拟地址 10.0.30.254","网关不需要"],
          answer: 2, explain: "PC 的网关只填 VIP，而不是任何一台路由器的物理接口。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["关掉 AR2","AR2 的 VRID 30 → 20","改 VIP","改 OSPF"],
          answer: 1, explain: "组号不一致，断链后就没有人认领这个 VIP。" },
        { q: "Backup 什么时候接任 Master？",
          options: ["立刻","在 Master_Down_Interval 内收不到通告时","路由表更新时","永远不接任"],
          answer: 1, explain: "Backup 超过 Master_Down_Interval 收不到通告即接任。" }
      ]
    },
    { id: "08", no: "EP08", unit: 3, title: "谁当主，谁说了算", grade: "B", video: "8.mp4", duration: "03:20",
      theorem: "VRRP 角色由优先级决定，大者 Master，默认 100；抢占开启时高优先级恢复立即夺回，关闭时保持 Backup。",
      counter: "抢占 ON → OFF：AR2 重启后优先级仍是 120，却保持 Backup。",
      source: "3.2.3/3.2.4 视频学习目标页（熟悉调整 VRRP 优先级功能与配置；熟悉 VRRP 跟踪、抢占、定时器配置）",
      tags: ["VRRP","优先级","抢占"],
      guide: [
        "默认优先级 100，数字越大越优先；平手时比接口 IP。",
        "把 AR2 调到 120，它当 Master；AR1 当 Backup。",
        "抢占开启时，高优先级的 AR2 恢复后立即夺回；关闭时，即使恢复也不抢。"
      ],
      takeaways: [
        "VRRP 角色由优先级决定：大者 Master，默认 100。",
        "抢占开启：高优先级恢复立即夺回；关闭：保持 Backup。",
        "抢占只在重启、恢复那一刻起作用。"
      ],
      quiz: [
        { q: "VRRP 默认优先级是多少？",
          options: ["0","100","120","255"],
          answer: 1, explain: "默认为 100；数字越大越优先。" },
        { q: "抢占关闭时，高优先级路由器恢复后会发生什么？",
          options: ["立即夺回 Master","保持 Backup","改优先级","关掉 VRRP"],
          answer: 1, explain: "关闭抢占后，它保持 Backup，不抢。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["改 VIP","抢占 ON → OFF","改 VRID","拔线"],
          answer: 1, explain: "只改了抢占开关。" }
      ]
    },
    { id: "09", no: "EP09", unit: 3, title: "网关活着，路却断了", grade: "B", video: "9.mp4", duration: "03:48",
      theorem: "VRRP 监视上行接口，上行 Down 时降低本机优先级指定值，使对端更高而抢占 Master；不配监视则下行活、上行断的 Master 继续吸流量并丢弃。",
      counter: "撤掉 track：上行断、Master 还在，流量收下就丢（黑洞）。",
      source: "3.2.4 实训任务四：与接口联动监视上行链路的配置练习",
      tags: ["VRRP","track","接口联动"],
      guide: [
        "上一集的补丁只处理“网关这一跳”的冗余：网关还活着，上行却断了。",
        "track 监视上行接口；接口 Down 时把本机优先级降一段（本集 120 → 90）。",
        "对端优先级 120 更高，抢到 Master；流量改走对端。不配 track，黑洞。"
      ],
      takeaways: [
        "track 把上行状态翻译成优先级变化。",
        "上行 Down → 优先级降低 → 对端更高 → 抢占 Master。",
        "不配监视，下行活、上行断的 Master 会继续吸流量并丢弃。"
      ],
      quiz: [
        { q: "track 在这集里起什么作用？",
          options: ["改 VIP","把上行状态转换成本机优先级","改 VRID","关闭 OSPF"],
          answer: 1, explain: "接口 Down 时降低优先级，让对端更高而抢占。" },
        { q: "本集 120 减 30 等于多少？",
          options: ["90","80","100","120"],
          answer: 0, explain: "120 − 30 = 90，低于对端的 120。" },
        { q: "不配 track 的后果是什么？",
          options: ["自动切换","Master 继续转发（实际丢弃），形成黑洞","网关消失","链路自动恢复"],
          answer: 1, explain: "网关还活着，上行已断，流量收下就丢。" }
      ]
    },
    { id: "10", no: "EP10", unit: 4, title: "L1 只看见自己这一区", grade: "A", video: "10.mp4", duration: "03:20",
      theorem: "L1 只用本区域 L1 LSDB 算区域内路由，去其他区域交给最近 L1-2 下发的 ATT 缺省；L2 骨干传区域间前缀。",
      counter: "AR2 的 level-1-2 → level-1，ATT 停发，L1 收不到缺省，跨区域断。",
      source: "4.1.2 实训任务二：IS-IS 的基本配置（本集按单边界变体，标注“假设区域划分”）",
      tags: ["IS-IS","L1/L2","ATT"],
      guide: [
        "区域 10 里是 L1 路由器；区域 20 里是 L2 路由器；边界是 L1-2。",
        "L1 只拿到本区域的 LSDB，只能算区域内的路。",
        "跨区域的路由，靠 L1-2 下发的 ATT 缺省，L2 骨干传区域间前缀。"
      ],
      takeaways: [
        "L1 的地图只有本区域，远方靠 ATT 缺省。",
        "L1-2 的 level 配置决定 ATT 发不发。",
        "区域间的明细由 L2 骨干传递。"
      ],
      quiz: [
        { q: "L1 路由器用什么算路由？",
          options: ["整个网络的 LSDB","本区域的 L1 LSDB","ARP 表","路由表缓存"],
          answer: 1, explain: "L1 只用本区域的 L1 LSDB 算区域内路由。" },
        { q: "L1 去其他区域靠什么？",
          options: ["默认路由指向任意路由器","最近 L1-2 下发的 ATT 缺省","静态路由","广播"],
          answer: 1, explain: "靠 L1-2 下发的 ATT 缺省。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["AR2 的 level-1-2 → level-1","删除区域 20","改 loopback","改 area 号"],
          answer: 0, explain: "AR2 改成 L1 后不再向上看 L2，ATT 停发。" }
      ]
    },
    { id: "11", no: "EP11", unit: 4, title: "把内网路由，带进 OSPF", grade: "A", video: "11.mp4", duration: "03:36",
      theorem: "OSPF 用 import-route static 把静态路由以 Type-5 LSA 泛洪到普通区域，外部默认 Type-2、开销不累加内部代价；区域内设备靠它到非 OSPF 网段。",
      counter: "撤掉 AR1 上的 import-route static，其他路由器学不到 192.168.10/20。",
      source: "4.2.3 实训任务三：OSPF 引入静态路由的配置",
      tags: ["OSPF","import-route","Type-5"],
      guide: [
        "LSW1 不跑 OSPF，只用静态路由；OSPF 域里其他路由器不知道它的内网。",
        "在 AR1 上用 import-route static 把静态路由引入 OSPF。",
        "静态路由变成 Type-5 LSA 泛洪到普通区域；外部默认 Type-2，不累加内部代价。"
      ],
      takeaways: [
        "引入后，静态路由变成 Type-5 LSA。",
        "外部默认 Type-2，不累加内部代价。",
        "撤销 import-route，其他路由器就学不到这两段内网。"
      ],
      quiz: [
        { q: "引入后静态路由变成什么？",
          options: ["Type-3 LSA","Type-5 LSA","LSP","ARP 表项"],
          answer: 1, explain: "import-route static 把静态路由以 Type-5 LSA 泛洪。" },
        { q: "OSPF 外部路由默认是什么类型？",
          options: ["Type-1","Type-2","Type-5","Type-7"],
          answer: 1, explain: "外部默认 Type-2，开销不累加内部代价。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["撤掉 import-route static","关闭 AR1","删 LSW1","改 area 号"],
          answer: 0, explain: "撤销引入，Type-5 LSA 消失。" }
      ]
    },
    { id: "12", no: "EP12", unit: 4, title: "同一段链路，先把账对齐", grade: "A", video: "12.mp4", duration: "03:21",
      theorem: "广播型链路上，IS-IS 由优先级最高者当选 DIS，DIS 周期发 CSNP 描述本链路 LSDB，其余路由器据此比对补齐，使同链路 LSDB 一致。",
      counter: "抑制 DIS 的 CSNP 发送，新路由器 LSDB 缺项、路由缺失。",
      source: "4.1.2 IS-IS 基本配置（.paper）",
      tags: ["IS-IS","DIS","CSNP","LSDB"],
      guide: [
        "广播链路上每段选一个 DIS：优先级最高（相同比 MAC）。",
        "DIS 周期发 CSNP 清单；其他路由器比对、发 PSNP 请求、补齐 LSP。",
        "结果是同一条链路上所有路由器的 LSDB 一致。"
      ],
      takeaways: [
        "DIS 是这段链路上的记账员：定清单、定期发 CSNP。",
        "其余路由器比对清单，缺什么就请求什么。",
        "CSNP 发不出去，新接入的路由器就会 LSDB 缺项。"
      ],
      quiz: [
        { q: "DIS 怎么选？",
          options: ["先到先得","优先级最高（相同比 MAC）","随机","只按端口号"],
          answer: 1, explain: "IS-IS 在广播链路上由优先级最高者当选 DIS。" },
        { q: "DIS 周期发送什么报文？",
          options: ["LSP","CSNP","PSNP","Hello"],
          answer: 1, explain: "DIS 周期发送 CSNP 描述本链路 LSDB。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["抑制 DIS 的 CSNP","关闭 DIS 优先级","删除 AR4","改 IP"],
          answer: 0, explain: "抑制 CSNP 后新路由器不知道缺什么，LSDB 就缺项。" }
      ]
    },
    { id: "13", no: "EP13", unit: 4, title: "两张表，互相学", grade: "A", video: "13.mp4", duration: "03:36",
      theorem: "只有在两个协议域边界路由器上双向执行重分布，OSPF 域与 IS-IS 域才能互学前缀；单向只造成单向可达。",
      counter: "撤掉 IS-IS 里的 OSPF 引入，只剩 OSPF→IS-IS，去程通、回程断。",
      source: "4.2.4 拓展任务：ISIS 与 OSPF 路由重分布的配置",
      tags: ["重分布","OSPF","IS-IS"],
      guide: [
        "两张表：左边 OSPF，右边 IS-IS；边界是 AR2 和 AR3，两台都跑两个协议。",
        "去程：OSPF 到边界，再从边界进 IS-IS；回程反过来。",
        "两个方向都要有“翻译”，两张表才能互学前缀。"
      ],
      takeaways: [
        "重分布不是一条命令：两个方向各一条。",
        "单向重分布只造成单向可达。",
        "边界路由器上做双向引入，才能互通。"
      ],
      quiz: [
        { q: "两张表要互相学，需要什么条件？",
          options: ["边界路由器上双向执行重分布","只要开 OSPF","只要开 IS-IS","只在一个方向引入"],
          answer: 0, explain: "双向重分布，两张表才能互学前缀。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["撤掉 IS-IS 里的 OSPF 引入","关掉 AR2","改 area","改 loopback"],
          answer: 0, explain: "只剩 OSPF→IS-IS，一个方向没了。" },
        { q: "单向重分布的结果是什么？",
          options: ["双向互通","去程通、回程断","完全不通","没有影响"],
          answer: 1, explain: "少了回程的引入，回程包找不到路。" }
      ]
    },
    { id: "14", no: "EP14", unit: 4, title: "一个 tag，挡住一个圈", grade: "A", video: "14.mp4", duration: "03:34",
      theorem: "双边界双向重分布会把已注入对端的前缀再回灌本域，形成次优或环路；route-policy 匹配前缀打 tag、只放行指定 tag，可消除回灌。",
      counter: "去掉 tag 过滤，回灌环路重现。",
      source: "4.2.4 双边界场景",
      tags: ["route-policy","tag","回灌"],
      guide: [
        "两边各有一个边界（AR2、AR3），同一条前缀会被引过去、又引回来。",
        "route-policy 匹配前缀打 tag；引入到对端时只放行没有 tag 的。",
        "带着 tag 的，不再引回去，回灌就被挡住。"
      ],
      takeaways: [
        "双边界双向重分布会产生回灌，形成次优或环路。",
        "tag + route-policy 只放行指定 tag，挡掉回灌。",
        "tag 只是记号，不改变路由本身。"
      ],
      quiz: [
        { q: "双边界双向重分布的风险是什么？",
          options: ["带宽变高","前缀回灌，形成次优或环路","接口变快","IP 冲突"],
          answer: 1, explain: "同一前缀在两张表间来回引，可能形成环路。" },
        { q: "route-policy 在本集里用什么挡住回灌？",
          options: ["改度量","匹配前缀打 tag，只放行指定 tag","改 area","改 VRID"],
          answer: 1, explain: "给前缀打 tag，引入时只放行没有 tag 的。" },
        { q: "本集 S4 唯一改动是什么？",
          options: ["去掉 tag 过滤","关闭 AR2","改 OSPF 进程号","链路上电"],
          answer: 0, explain: "去掉 tag 过滤，回灌重新出现。" }
      ]
    }
  ]
};
