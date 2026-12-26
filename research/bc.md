# PECICB701A · Blockchain and Cryptocurrency

## Which paper matches?

The [first screenshot](../syllabus/Screenshot%202026-12-26%20005107.png) and [continuation](../syllabus/Screenshot%202026-12-26%20005120.png) match the course objectives, chapters and marks in [MAKAUT's IoT syllabus, pages 3–4](https://makautexam.net/aicte_details/Syllabus/CSEIOT/sem722.pdf#page=3). The course includes Ethereum programming, tokenization and ICOs in the objectives, so the guide includes them alongside chapter 5.

| Official record | Verification |
| --- | --- |
| [2023–24 odd routine, p. 42](https://makautexam.net/pdf21/Routine_Odd_2023_24_Phase_1.pdf#page=42) | Semester VII, PECICB701A, Blockchain and Cryptocurrency, 7804 |
| [2024–25 provisional odd routine, p. 60](https://makautexam.net/pdf21/PROV_ROUTINE_ODD_24_25.pdf#page=60) | Same code, title and 7804 |
| [2025–26 provisional odd routine, p. 43](https://makautexam.net/pdf21/PROVISIONAL_ROUTINE_ODD_2025_26_P1.pdf#page=43) | Same code, title and 7804. The page also lists PECICB701A for Digital Forensics, 7830 |
| [2026–27 provisional odd routine, pp. 29–31](https://makautexam.net/pdf21/Provisional_Routine_Odd_Sem_2026-27_P1.pdf#page=30) | IoT streams 309 and 314 pair PECICB701A with Blockchain and Cryptocurrency, 7804. Stream 317 pairs PECICB701A with Digital Forensics, 7830. Cyber Security in Block Chain Technology, 7805, is a separate course |

**Public PYQ search.** I searched by code, variants with spaces and hyphens, title, UPID 7804 and padded 007804, with examination terms, year filters and document searches. I checked the [CSE](https://www.makaut.com/btech-cse-question-papers.html), [IT](https://www.makaut.com/btech-it-question-papers.html) and [other B.Tech](https://www.makaut.com/btech-others-question-papers.html) archive indexes. I could verify no exam sheet carrying the matching paper identity. These searches cannot rule out unindexed copies. Timetables establish a three-hour slot. The syllabus specifies 70 end-term marks. Neither establishes the question groups or frequency of any topic. The site provides original exam practice with 5- and 15-mark writing targets, without a claim of previous appearance or a guaranteed paper pattern.

## Practice priorities from syllabus weights

The [marks column and outcomes](https://makautexam.net/aicte_details/Syllabus/CSEIOT/sem722.pdf#page=3) are the basis for these recommendations. Marks by chapter are 10 + 10 + 15 + 10 + 5 + 10 + 10 = 70. Those weights indicate coverage, not the size of any individual question.

1. Start revision with chapter 3, worth 15 marks. Explain what a hash, signature, VRF and zero-knowledge proof each establish. Draw a Merkle tree.
2. Rehearse a whole payment in chapter 4. It directly exercises the course outcomes on Bitcoin consensus, network components and alternative designs.
3. Connect chapters 1 and 2 through the double-spend problem. Reconstruct the four-member PBFT example and explain total order.
4. Draw Fabric's transaction flow, particularly the difference between endorsement and commitment. Chapter 6 has 10 marks across three hours.
5. Compare the three attack categories and explain why privacy, committee selection and parallelism solve different problems. Chapter 7 carries 10 marks. Practise Script versus Ethereum and a contract trace for chapter 5's 5 marks.

## Technical checks

- **Distributed agreement.** The [original generals paper](https://lamport.azurewebsites.net/pubs/byz.pdf), [consensus and atomic broadcast in a crash model](https://ecommons.cornell.edu/entities/publication/7948ff49-7263-49f8-a29b-d062e7cbb240) and [PBFT paper](https://pdos.csail.mit.edu/archive/6.824-2007/papers/castro-practicalbft.pdf) support the distinctions among failure models. The guide applies 2f + 1 matching commits specifically to 3f + 1 replicas.
- **Cryptographic primitives.** See [Princeton's chapter on hashes and signatures](https://assets.press.princeton.edu/chapters/s10908.pdf), [RFC 9381 on VRFs](https://www.rfc-editor.org/rfc/rfc9381.html) and [zero-knowledge properties](https://ethereum.org/en/zero-knowledge-proofs/).
- **Bitcoin.** The [original paper](https://bitcoin.org/bitcoin.pdf) explains the payment goal. Bitcoin developer references cover [outputs and Script](https://developer.bitcoin.org/devguide/transactions.html), [blocks and accumulated work](https://developer.bitcoin.org/devguide/block_chain.html) and [pool mining](https://developer.bitcoin.org/devguide/mining.html).
- **Ethereum.** See [Solidity fundamentals](https://docs.soliditylang.org/en/latest/introduction-to-smart-contracts.html), [gas](https://ethereum.org/developers/docs/gas/), [proof of stake](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/), [formal verification](https://ethereum.org/en/developers/docs/smart-contracts/formal-verification/) and [token standards](https://ethereum.org/en/developers/docs/standards/tokens/). [Contract automation](https://lawcom.gov.uk/project/smart-contracts/) and [ICO terminology](https://www.sec.gov/newsroom/speeches-statements/statement-clayton-2017-12-11) are included as academic concepts only, without applying foreign regulations to India.
- **Fabric.** Official documentation covers [modularity](https://hyperledger-fabric.readthedocs.io/en/latest/whatis.html), [transaction flow](https://hyperledger-fabric.readthedocs.io/en/latest/txflow.html), [private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html) and [the distinction between Raft and BFT ordering](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html).
- **Privacy, risks and scaling.** The [Zcash specification](https://zips.z.cash/protocol/protocol.pdf) describes commitments and nullifiers. The papers introducing the [Sybil threat](https://www.microsoft.com/en-us/research/publication/the-sybil-attack/) and [selfish mining](https://arxiv.org/abs/1311.0243) distinguish identity and incentive risks. [Algorand's protocol](https://dev.algorand.co/concepts/protocol/overview/) uses stake-weighted committees. [OmniLedger](https://discovery.ucl.ac.uk/id/eprint/10116631/) illustrates random shard assignment and coordinated commitment across shards.
