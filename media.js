const PUBLICATIONS = {
  "gdhc": {
    "paper": "https://arxiv.org/abs/2612.29156",
    "title": "GDHC",
    "cards": {
      "en": {
        "source": "https://x.com/junyuan_shang/status/2133955458734190833",
        "items": [
          {
            "file": "assets/gdhc/en-1.svg",
            "text": "GDHC · Gated Delta Hyper-Connections, ICLR 2027. In this example, mixing gives (2, 2, 6, 6). Decay halves it to (1, 1, 3, 3). Erasing gives (1, 1, 2, 2), then writing gives (1, 1, 4, 4)."
          },
          {
            "file": "assets/gdhc/en-2.png",
            "text": "The blue bars show read shares and the red bars show write shares for streams s0 through s3. In our 4B iHC MoE at L10, reads were 34.5%, 7.1%, 7.4%, 50.9% and writes were 3.2%, 93.7%, 1.7%, 1.4%. In DeepSeek-V4-Flash mHC at L8, reads were 38.7%, 48.7%, 0.4%, 12.2% and writes were 1.3%, 92.7%, 3.8%, 2.2%. Each example shows a snapshot of a single attention layer."
          },
          {
            "file": "assets/gdhc/en-3.png",
            "text": "The common mode is the stream mean copied to each stream. Doubly stochastic mixing preserves it. Additive residual updates can accumulate. Writing (0, 0, 2, 2) each step takes the mean from 4 to 5, 6, then 7. In a 7B MoE with mHC at 50K steps, the common-mode energy share rose from 26.4% at layer 1 to 72.1% at layer 29."
          },
          {
            "file": "assets/gdhc/en-4.png",
            "text": "Four residual streams carry one feature each. Pairwise averaging turns (1, 3, 5, 7) into (2, 2, 6, 6) and keeps the mean at 4. In this example, global decay halves the state to (1, 1, 3, 3). Removing a third of its component in the write direction gives (1, 1, 2, 2). Adding the new write (0, 0, 2, 2) gives (1, 1, 4, 4). The mean is 2.5, compared with 5 for direct addition."
          },
          {
            "file": "assets/gdhc/en-5.png",
            "text": "Common-mode RMS at attention inputs across layers 1 to 29 in 7B MoEs at 50K steps. For mHC it rises from 1.13 to 14.83, while mHC plus GDHC moves from 13.82 to 5.26. For iHC it rises from 1.25 to 16.71, while iHC plus GDHC stays nearly flat, starting at 6.10 and ending at 6.38."
          },
          {
            "file": "assets/gdhc/en-6.png",
            "text": "On the 7B MoE at 52.43B tokens, adding GDHC to iHC raised 8 of 10 task scores and the average rose from 26.79 to 28.09. At 83.89B tokens, 7 of 10 improved and the average rose from 29.32 to 30.17. The gains were 1.30 and 0.86 points before rounding the averages. On a separate MoE with 710M active parameters versus iHC, training step time rose by 1.6% and GPU time per decoding step by 0.14–0.19%. KV cache size was unchanged."
          }
        ]
      },
      "zh": {
        "source": "https://www.xiaohongshu.com/discovery/item/6b2521f7000000001600b1f2?source=webshare&xhsshare=pc_web&xsec_token=ABhYOoEr1nTa94CuFrQ2ATQCZrHpGfYd9IA7MzT7i-x1Y=&xsec_source=pc_share",
        "items": [
          {
            "file": "assets/gdhc/zh-1.svg",
            "text": "GDHC · ICLR 2027。图中四条残差流混合后是 (2, 2, 6, 6)，衰减后是 (1, 1, 3, 3)，擦除后是 (1, 1, 2, 2)，最后写入新信息，得到 (1, 1, 4, 4)。"
          },
          {
            "file": "assets/gdhc/zh-2.png",
            "text": "四条残差流按 s0 到 s3 排列，蓝色代表读取，红色代表写入。我们的 4B iHC MoE 在 L10 的读取门权重占比依次为 34.5%、7.1%、7.4%、50.9%，写入为 3.2%、93.7%、1.7%、1.4%。DeepSeek-V4-Flash 在 L8 的读取占比为 38.7%、48.7%、0.4%、12.2%，写入为 1.3%、92.7%、3.8%、2.2%。各取一个注意力层的快照，读写分别归一化。"
          },
          {
            "file": "assets/gdhc/zh-3.png",
            "text": "四条流的同一个特征为 1、3、5、7，拆成共模分量 (4, 4, 4, 4) 加上零均值的偏差 (−3, −1, 1, 3)。两两取平均得到 2、2、6、6，共模分量不变。"
          },
          {
            "file": "assets/gdhc/zh-4.png",
            "text": "严格双随机混合下，下一层均值等于旧均值加上本层写入的均值。若每次写入 (0, 0, 2, 2)，均值从 4 依次增到 5、6、7。反向写入也能抵消。7B mHC 训练 50K 步时，共模能量占比从第 1 层的 26.4% 上升至第 29 层的 72.1%。"
          },
          {
            "file": "assets/gdhc/zh-5.png",
            "text": "Decay 全局衰减。以四条残差流的一个特征为例。把 1、3、5、7 两两平均写回，得到 2、2、6、6，均值仍为 4。用相同的保留系数 0.5 衰减四条流后，得到 1、1、3、3，均值降到 2。实际保留系数由当前输入决定。"
          },
          {
            "file": "assets/gdhc/zh-6.png",
            "text": "Erase 定向擦除。假设后两路将各写入 2。先沿写入方向擦除三分之一，四条流从 1、1、3、3 变为 1、1、2、2。再写入后得到 1、1、4、4。擦除和写入的强度独立学习。这次写入后，均值为 2.5，直接相加的均值为 5。"
          },
          {
            "file": "assets/gdhc/zh-7.png",
            "text": "7B MoE 训练 50K 步时，比较第 1 层到第 29 层的注意力输入共模 RMS。mHC 从 1.13 升至 14.83，加入 GDHC 后从 13.82 降至 5.26。iHC 从 1.25 升至 16.71，加入 GDHC 后首尾为 6.10 和 6.38，整体趋平。"
          },
          {
            "file": "assets/gdhc/zh-8.png",
            "text": "对比 iHC，7B MoE 加入 GDHC 后，在 52.43B tokens 时十项任务中八项提高，均分从 26.79 升到 28.09。在 83.89B tokens 时七项提高，均分从 29.32 升到 30.17。按未舍入均分计算，分别提升 1.30 和 0.86 分。另用激活参数量为 0.71B 的 MoE 测量开销，相比 iHC，训练单步耗时增加 1.6%，解码单步 GPU 耗时增加 0.14% 至 0.19%，KV cache 大小不变。"
          }
        ]
      }
    },
    "film": {
      "en": {
        "source": "https://x.com/junyuan_shang/status/2136498245807509817",
        "file": "assets/gdhc/film-en.mp4",
        "cover": "assets/gdhc/cover-en.jpg",
        "text": [
          "Ears up!",
          "ERNIE’s online!",
          "See this pencil?",
          "One end writes.",
          "Flip it over, and it erases.",
          "What if a residual connection",
          "could learn to erase a little, too?",
          "Training ERNIE 5.5 Flash, we saw a pattern.",
          "Reads spread out.",
          "Writes clustered.",
          "Look at our model and DeepSeek-V4-Flash.",
          "In each example, one stream gets",
          "over 90% of the write weight!",
          "The average is four.",
          "Copy it to every stream.",
          "That’s the common mode.",
          "One more write, and the mean is five!",
          "Keep adding in the same direction,",
          "and the common mode can grow with every layer.",
          "What if we erased a little first?",
          "Linear attention passes state from token to token.",
          "What if we tried that across layers?",
          "That’s GDHC.",
          "First, decay.",
          "All four streams shrink.",
          "So does the common mode.",
          "Next, erase.",
          "Trim the old state along the write direction.",
          "Now, write!",
          "How much to erase, and how much to write?",
          "The model learns those separately.",
          "At layer 29, the common-mode RMS",
          "fell by more than half.",
          "On our 7B parameter model,",
          "eight out of ten scores improved.",
          "The average went up by 1.3.",
          "We timed a separate run.",
          "Each training step took 1.6% longer.",
          "No extra KV cache!",
          "We hope decay and erase become standard",
          "in foundation models.",
          "We’re still refining them!",
          "Like, repost, follow!",
          "Bye-bye!",
          "[giggles]",
          "MEGA!"
        ]
      },
      "zh": {
        "source": "https://www.xiaohongshu.com/discovery/item/6b2f8338000000000f029ede?source=webshare&xhsshare=pc_web&xsec_token=ABwkw6mrYMWCqii3b0SvIbKDsxgcL4GjEc5tZ5Tw6whS4=&xsec_source=pc_share",
        "file": "assets/gdhc/film-zh.mp4",
        "cover": "assets/gdhc/cover-zh.jpg",
        "text": [
          "问号上线，",
          "二妮出现！",
          "你看，铅笔这头能写，",
          "翻过来，还能擦。",
          "那，残差连接能不能",
          "也学会擦掉一点旧信息呢？",
          "训练 ERNIE 5.5 Flash 时，",
          "我们发现，读得分散，",
          "写得却很集中。",
          "咦？看这两个例子。",
          "明明有四条流，",
          "怎么九成多的写入权重",
          "都跑到一条上啦？",
          "四条流的均值是 4。",
          "把它复制到每条流，",
          "就是共模分量。",
          "再写一次，均值变成了 5。",
          "旧的留着，新的往上加。",
          "方向一致的话，",
          "共模就可能越积越大。",
          "要不，先擦，再写？",
          "线性注意力，在词元之间传递状态。",
          "把这个思路搬到层与层之间，",
          "就有了 GDHC。",
          "先让四条流一起衰减，",
          "共模也跟着变小了。",
          "再沿着写入的方向，",
          "擦掉一部分旧信息。",
          "最后，写入新内容。",
          "擦多少，写多少，",
          "分开学。",
          "看第 29 层。",
          "加上 GDHC，",
          "共模的均方根小了很多。",
          "7B 模型上，",
          "十项任务有八项进步，",
          "平均分提高了 1.3 分。",
          "单独测速，",
          "训练每步多花 1.6% 的时间，",
          "KV 缓存不变。",
          "希望这两招能成为基模里的标配。",
          "我们还在迭代，",
          "下次接着聊！",
          "一键三连，",
          "二妮下线！",
          "（偷笑）",
          "MEGA！"
        ]
      }
    }
  },
  "moue": {
    "paper": "https://arxiv.org/abs/2603.04971",
    "title": "MoUE",
    "cards": {
      "en": {
        "source": "https://x.com/junyuan_shang/status/2134673888307286296",
        "items": [
          {
            "file": "assets/moue/en-1.svg",
            "text": "MoUE · Mixture of Universal Experts, ICLR 2027. A token routes to A and U in the first layer, B and C in the second, and D and U in the third. Both calls to U use the same weights."
          },
          {
            "file": "assets/moue/en-2.png",
            "text": "A whole-block loop applies the same Transformer block three times. MoUE keeps attention and RMSNorm weights separate in each layer. The token picks experts A and U, B and C, then D and U. A dashed line connects the two calls to U. Both use the same weights without an extra layer."
          },
          {
            "file": "assets/moue/en-3.png",
            "text": "Five layers with 12 private experts each become five layers with 6 private experts each plus one shared pool of 30. Each layer now has 36 choices, while the total remains 60."
          },
          {
            "file": "assets/moue/en-4.png",
            "text": "A private expert is called 10 times in one layer. A shared expert is called 10 times in each of 5 layers. For 36 candidates and top-2 routing at the default loss coefficient, validation perplexity is 26.37 for layer-wise balancing, 25.75 when pooling across layers and 25.40 with connectivity normalization."
          },
          {
            "file": "assets/moue/en-5.png",
            "text": "At fixed total and active parameters in each series, 160M top-2 accuracy rises from 41.0 to 41.5, 41.6 and 42.3 percent with 12, 18, 24 and 36 candidates. For 700M top-8, 64, 96, 128 and 192 candidates give 43.8, 44.1, 44.4 and 44.7 percent. Both results average 9 tasks. Training steps took 2.9% and 3.2% longer than with a standard MoE, respectively."
          },
          {
            "file": "assets/moue/en-6.png",
            "text": "On a different set of 9 tasks, continued pretraining with MoUE improves the OLMoE mean from 30.2 to 34.4. With supervised fine-tuning, the OLMoE mean rises from 46.5 to 48.4, and JetMoE from 53.7 to 54.8. Best listed MoUE variants for each training setting."
          }
        ]
      },
      "zh": {
        "source": "https://www.xiaohongshu.com/discovery/item/6b27f0300000000012038c53?source=webshare&xhsshare=pc_web&xsec_token=ABvSUAnFv-nKV1afKRzBI6y_Ucmma6vUqtpEobBcUJCdQ=&xsec_source=pc_share",
        "items": [
          {
            "file": "assets/moue/zh-1.svg",
            "text": "MoUE · ICLR 2027。一个词元在第一层选择 A 和 U，第二层选择 B 和 C，第三层选择 D 和 U。两次调用专家 U 时，共用同一套权重。"
          },
          {
            "file": "assets/moue/zh-2.png",
            "text": "上图为整块 Loop，连续三步使用同一组 Transformer 块权重。下图是 MoUE，三层的 Attention 和 RMSNorm 各自独立。一个 token 在三层依次选择 A 和 U、B 和 C、D 和 U。虚线表示第 1 层和第 3 层复用同一份专家 U 的权重，无需额外跑一层。"
          },
          {
            "file": "assets/moue/zh-3.png",
            "text": "示例里 5 层各有 12 个专家，共 60 个。每层保留 6 个专属专家，余下 30 个由 5 层共享。每层可以选到 36 个专家，模型仍然只存 60 份专家权重。"
          },
          {
            "file": "assets/moue/zh-4.png",
            "text": "每个 token 在每层选 2 个专家。12 个中取 2 个有 66 种组合，36 个中取 2 个有 630 种组合，约为原来的 9.5 倍。160M 模型在两种配置下都是 12 层，每个 token 都调用专家 24 次，专家前馈计算量基本不变。"
          },
          {
            "file": "assets/moue/zh-5.png",
            "text": "示例中专属专家只在一层被调用 10 次，共享专家在 5 层各被调用 10 次。跨层负载均衡汇总组内统计并按可用层数校正。在 36 选 2 实验中，验证集困惑度从逐层均衡的 26.37 降至 25.40。"
          },
          {
            "file": "assets/moue/zh-6.png",
            "text": "同一个 token 依次选择 AB、BD、BC 的示例。通用路由器可参考同一 token 在同组前面几层的路由状态。无状态、冻结状态、逐层更新状态的验证集困惑度依次为 25.83、25.59、25.40。"
          },
          {
            "file": "assets/moue/zh-7.png",
            "text": "每组总参数与每个 token 的激活参数保持不变。160M 模型候选数从 12、18、24 到 36，九项平均准确率分别是 41.0%、41.5%、41.6%、42.3%。700M 模型候选数从 64、96、128 到 192，分别是 43.8%、44.1%、44.4%、44.7%。"
          },
          {
            "file": "assets/moue/zh-8.png",
            "text": "渐进转换后，OLMoE 在继续预训练下的九项平均分由 30.2 升至 34.4。监督微调下，OLMoE 从 46.5 升到 48.4，JetMoE 从 53.7 升到 54.8。另在 160M 和 700M 扩宽实验中，与普通 MoE 相比，训练单步耗时分别增加 2.9% 和 3.2%。"
          }
        ]
      }
    }
  }
};
