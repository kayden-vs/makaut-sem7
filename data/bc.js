window.guide.bc = {
  evidence: `**Match the paper by name and ID.** The 2026–27 provisional MAKAUT routine lists Blockchain and Cryptocurrency as PECICB701A, UPID 7804, for the IoT streams. The same code also labels Digital Forensics (7830) elsewhere. The 2023–24, 2024–25 and 2025–26 routines all pair Blockchain with 7804.

**Where to spend time.** The syllabus assigns 70 end-term marks. Chapters 1–7 carry 10, 10, 15, 10, 5, 10 and 10 respectively. Learn 1 → 2 → 3 → 4 in order the first time. On revision, lead with cryptography. Then draw a Bitcoin payment, work a Byzantine quorum example and trace a Fabric transaction. Fabric gets 10 marks for just 3 teaching hours. Reserve one pass for the privacy comparisons and Ethereum too.

**Evidence limit.** No public past paper with a verifiable matching header was found. The 5- and 15-mark tasks are original practice based on the syllabus and course outcomes. Longer questions combine topics where useful. Treat the weights as preparation guidance and follow the instructions on your actual paper.`,
  sources: [
    ["MAKAUT · PECICB701A syllabus, pp. 3–4", "https://makautexam.net/aicte_details/Syllabus/CSEIOT/sem722.pdf#page=3", "Matches both screenshots, including chapter marks, Ethereum programming, tokenization and ICOs."],
    ["MAKAUT · 2026–27 provisional routine, pp. 29–31", "https://makautexam.net/pdf21/Provisional_Routine_Odd_Sem_2026-27_P1.pdf#page=30", "7804 for Blockchain and 7830 for Digital Forensics share a code. A routine verifies identities and time slots only."],
    ["MAKAUT · 2025–26 provisional routine, p. 43", "https://makautexam.net/pdf21/PROVISIONAL_ROUTINE_ODD_2025_26_P1.pdf#page=43", "Confirms PECICB701A and UPID 7804."],
    ["MAKAUT · 2024–25 provisional routine, p. 60", "https://makautexam.net/pdf21/PROV_ROUTINE_ODD_24_25.pdf#page=60", "Matches PECICB701A and 7804."],
    ["MAKAUT · 2023–24 routine, p. 42", "https://makautexam.net/pdf21/Routine_Odd_2023_24_Phase_1.pdf#page=42", "Matches PECICB701A and 7804."],
    ["Nakamoto · Bitcoin paper", "https://bitcoin.org/bitcoin.pdf", "Double spending, peer-to-peer networks, proof of work and privacy."],
    ["Bitcoin developer guide · Transactions", "https://developer.bitcoin.org/devguide/transactions.html", "Unspent outputs, Script and the classic P2PKH example."],
    ["Bitcoin developer guide · Block chain", "https://developer.bitcoin.org/devguide/block_chain.html", "Merkle roots, forks and accumulated proof of work."],
    ["Castro and Liskov · Practical Byzantine Fault Tolerance", "https://pdos.csail.mit.edu/archive/6.824-2007/papers/castro-practicalbft.pdf", "Fault assumptions, message phases and thresholds for PBFT."],
    ["Chandra and Toueg · Consensus and atomic broadcast", "https://ecommons.cornell.edu/entities/publication/7948ff49-7263-49f8-a29b-d062e7cbb240", "The relationship in the asynchronous crash-failure model."],
    ["Princeton University Press · Cryptographic building blocks", "https://assets.press.princeton.edu/chapters/s10908.pdf", "Puzzle friendliness, hash pointers and signatures."],
    ["RFC 9381 · Verifiable random functions", "https://www.rfc-editor.org/rfc/rfc9381.html", "How a VRF combines a deterministic result with public verification."],
    ["Ethereum · Proof of stake", "https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/", "Validators, attestations, finality and penalties."],
    ["Solidity · Introduction to smart contracts", "https://docs.soliditylang.org/en/latest/introduction-to-smart-contracts.html", "Contract code, state and the Ethereum Virtual Machine."],
    ["Hyperledger Fabric · Transaction flow", "https://hyperledger-fabric.readthedocs.io/en/latest/txflow.html", "Endorsement, ordering, validation and ledger updates."],
    ["Hyperledger Fabric · Ordering service", "https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html", "Raft and BFT orderers in different versions."],
    ["Zcash · Protocol specification", "https://zips.z.cash/protocol/protocol.pdf", "Commitments, nullifiers and shielded spending."],
    ["Algorand · Consensus overview", "https://dev.algorand.co/concepts/protocol/overview/", "Committee selection, soft votes and certification."],
    ["OmniLedger · Sharded ledgers", "https://discovery.ucl.ac.uk/id/eprint/10116631/", "Shard assignment and cross-shard transactions in one research design."]
  ],
  order: [3,4,2,6,7,1,5],
  units: [
    {
      title: "Why blockchains exist",
      why: "If you sell one digital ticket twice, whose copy should the gate accept?",
      lessons: [
        ["Start with a double booking", `Riya owns ticket 17. She sends a signed transfer to Kabir and another to Ana. Two gates receive the messages in different orders. Both transfers might carry her genuine signature. Who owns the ticket now?

A **ledger** is a record of events such as issue and transfer. A central ticket office could keep one database and refuse the second sale. But what if several colleges run the event together and none should have sole control?

Each college can keep a copy, called a **replica**. This gives backup and allows independent checks. It creates a new problem. The colleges must agree which transfer comes first, even when messages arrive late. A **blockchain** groups transactions into ordered blocks, links each block to its predecessor by a hash and uses shared rules to agree on a history. Applying that history gives the current **state**, such as who owns each ticket.

> A signature answers “Who approved this?” Consensus answers “Which history do we accept?” Validation answers “Is this allowed in that history?”`],
        ["Distributed, decentralized and permissioned", `A **node** is a computer participating in the network. Peers can pass messages to each other directly. A **distributed** system runs across multiple machines. **Decentralization** describes how much control is spread among independent parties. One company can operate 100 database replicas and still make every decision itself.

| System | Who controls updates? | Useful when |
| Central database | The operator applies its rules | One trusted college runs its own gate |
| Permissioned ledger | Approved organizations follow agreed policies | Several colleges share a register |
| Permissionless chain | Open participants validate under protocol rules | Strangers want to exchange digital value |

Read access and the right to validate are separate choices. Even a permissioned ledger can publish selected information. Replication adds storage, delay and coordination cost. If a trusted office already settles disputes well, a normal database may be simpler.`],
        ["How a chain remembers", `A **hash** is a short, fixed-size fingerprint computed from data. A **hash pointer** tells you which earlier record to look up and what its fingerprint should be. A block header holds summary information including a link to the preceding header. The first block is the **genesis block**.

\`\`\`
Block 0        Block 1          Block 2
genesis   ←    prev = H(0)  ←   prev = H(1)
               Riya → Kabir     Kabir → Dev
\`\`\`

Read time from left to right. The arrows point back. H(1) means the fingerprint of block 1's header, which also commits to its transactions.

If someone edits the first transfer, the transaction summary changes. An honest copy of block 2 still expects the old fingerprint. A node can detect the mismatch. A person could recompute links on a private copy, so the **consensus rules** for accepting a history matter too. Tamper evidence and agreement work together.

Consensus cannot tell whether a ticket seller actually owns the venue. It orders digital claims under the rules it is given.`],
        ["Model the failures before choosing rules", `A **fault model** lists what can go wrong. An **adversary model** says what a malicious party can control, how much influence it has and what the system assumes about message delivery.

| Failure | What the gate sees | Relevant response |
| Crash | A server goes silent | Replicas and a replacement leader |
| Omission or delay | A message disappears or arrives late | Retries and a rule for waiting |
| Partition | Two groups cannot reach each other | Some protocols pause decisions until enough peers reconnect |
| Byzantine fault | A peer reports different owners to different gates | Authenticated messages and enough independent votes |

In the **Byzantine Generals problem**, separated generals must agree to advance or retreat together. A traitor may tell each side a different story. Loyal generals need one consistent decision. In the commander version they must also follow a loyal commander's order. Substitute validators for generals and the next block for the order.

A signed lie is still possible. A signature links the message to its author, while a Byzantine fault-tolerant (BFT) protocol aims to keep honest replicas consistent despite some lying participants.`],
        ["What Nakamoto combined and why scaling is hard", `Digital cash is easy to copy. **Double spending** means trying to spend the same available value in conflicting payments. Nakamoto's goal was direct electronic payment without relying on a financial intermediary to check every spend.

- **Digital cash and signatures** let keys control value.
- **Hash-linked timestamping** connects each batch to earlier batches.
- **Peer-to-peer broadcast** distributes transactions and blocks.
- **Proof of work** ties influence to computing effort in an open network. Rewards motivate participation.
- **Distributed agreement** supplies the common-history goal. Bitcoin approaches it with probabilistic settlement, unlike a fixed committee taking explicit final votes.

**Throughput** counts transactions per second. **Latency** measures waiting time. Larger blocks can carry more transfers but take longer to distribute and check. Faster blocks leave less time for news to spread, increasing temporary forks. In voting systems, a round where everyone contacts everyone else creates about n² messages among n participants. More nodes improve redundancy but can make agreement slower.

Batching shares overhead among many payments. Smaller committees reduce voting traffic but need trustworthy selection. Sharding divides work and introduces cross-group coordination. Each option moves some cost elsewhere.`]
      ],
      recap: [
        "One genuine key can authorize two conflicting payments.",
        "Copies help availability. Shared order makes their results agree.",
        "The chain points backwards and history reads forwards.",
        "A crash is silence. A Byzantine peer can tell different stories.",
        "Throughput counts work per second. Latency counts waiting time."
      ],
      quiz: [
        ["What does a ledger record and how does state differ?", "A ledger records events. The state is their current result, such as the latest owner."],
        ["Can a company run a distributed yet centrally controlled system?", "Yes. One company may control all replicas."],
        ["What is a hash pointer?", "A reference to data together with an expected hash for checking it."],
        ["Why can two correctly signed transfers still conflict?", "The same owner may sign two transactions that try to consume the same value."],
        ["What is a network partition?", "A communication failure that separates nodes into groups unable to exchange messages."],
        ["How many direct messages are sent if 10 validators each contact every other validator once?", "10 × 9 = 90. This all-to-all step grows roughly as the square of the group size."]
      ],
      exam: [
        [15,"Explain the need for a distributed ledger, Nakamoto’s design and the cost of scaling consensus.", `### Need and problem
A ledger records transactions. Independent replicas reduce dependence on one operator, allow audit and preserve data through some failures. In a payment system Alice can sign two transfers of the same funds. Different replicas may receive them in opposite orders. Each replica needs validity checks and an agreed order before updating balances.

### Components and flow
1. An owner authorizes a transaction with a digital signature and sends it to peers.
2. Nodes check spending conditions. Miners group eligible transactions into blocks. A Merkle root summarizes the transactions. A previous-header hash ties the new block to its parent.
3. Miners supply proof of work for a candidate block. Changing its contents changes the commitment and hence the work to be checked.
4. Nodes independently reject invalid blocks and follow the valid chain with the most accumulated work. Of two conflicting spends, at most one can survive in a valid history.
5. Rewards encourage mining. Later blocks add confirmations, giving increasing confidence under the honest-work and connectivity assumptions.

### Limits
Replication consumes bandwidth and storage. Larger blocks give more capacity but take longer to relay. Shorter intervals can create competing tips. Traditional BFT voting also faces heavy message exchange as membership grows. Batching reduces overhead, while committees need fair selection and sharding needs coordination across groups. The design is useful when independent parties need a shared history and accept these costs.`, "Combines the 10-mark introduction with Bitcoin, a separate 10-mark chapter."],
        [5,"Describe the Byzantine Generals problem using a blockchain example.", `Separated generals must take one coordinated action although a traitor can send conflicting instructions. Loyal participants must agree and must respect a loyal commander’s instruction in the commander version.

In a ledger, a faulty proposer might send different blocks for the same height. Honest nodes should avoid finalizing conflicting blocks. A crash only removes a response, while a Byzantine participant may actively mislead others. Authentication identifies the sender. BFT protocols also require overlapping groups of votes under a stated bound on faulty members.`, "Connects the fault models in chapters 1 and 2."],
        [5,"Why do hash links make edits visible? Explain their limit.", `A hash pointer stores a reference and a fingerprint of earlier data. A block commits to a transaction summary and its parent's header hash. Editing an old transfer changes its summary and header hash, so the next block's stored reference fails to match. Following the links from a trusted tip reveals the inconsistency. An editor could recompute a private set of links. Consensus and independent validation decide whether other participants will accept a history.`, "Hash pointers link introductory theory to chapter 3."]
      ]
    },
    {
      title: "Consensus and fault tolerance",
      why: "How can four gate servers settle on one owner when a server is lying?",
      lessons: [
        ["Three promises of consensus", `**Consensus** lets correct participants choose one value among proposals. The choice might be which block occupies the next slot.

| Property | Plain meaning | Test it with ticket 17 |
| Agreement | Correct nodes never decide differently | They all pick Kabir |
| Validity | A decision obeys the protocol's proposal rules | No invented ticket holder |
| Termination | Every correct node eventually decides under the stated conditions | The queue can move |

One common validity rule says that if every correct participant proposes the same value, that value must win. Blockchain systems often also require external validity, such as correct signatures and unspent inputs.

**Safety** means something wrong never happens, such as two honest nodes finalizing incompatible decisions. **Liveness** means useful progress eventually happens. When links break, a protocol may wait rather than risk incompatible decisions. A permanently frozen ledger can preserve agreement and still fail liveness.

In a **synchronous** model delays have known bounds. **Asynchronous** means there is no fixed known delivery deadline. It can be impossible to distinguish a crash from a very slow reply. Many practical protocols assume **partial synchrony**, where messages eventually arrive within a suitable bound. This matters when arguing that the protocol makes progress.`],
        ["Atomic broadcast gives everyone the same queue", `Broadcasting a request only means sending it to the group. **Atomic broadcast**, also called total-order broadcast with reliability, determines the sequence in which correct replicas deliver messages to their applications. Raw packets may arrive in different orders.

- **Validity** means a message broadcast by a correct process eventually gets delivered there.
- **Agreement** means delivery by one correct process leads to delivery by all correct processes.
- **Integrity** rules out fabricated and duplicate deliveries.
- **Total order** means every pair delivered by correct processes is delivered in the same relative order.

Gate A receives “transfer to Ana” first. Gate B receives “transfer to Kabir” first. If both deliver Kabir's transfer first to the application, both set Kabir as owner and reject the later conflicting transfer. They need the same starting state and deterministic rules too.

**Connection to consensus.** For one choice, broadcast each proposal atomically and decide the first eligible proposal delivered. In the other direction, reliably spread requests and use repeated consensus to pick the next batch, with fixed ordering inside each batch and duplicate removal. The formal equivalence holds in standard asynchronous crash-failure models. Byzantine variants also need agreed validity and authentication rules.

> One consensus decision fills one slot. Repeated decisions can fill the whole register. “Atomic” here doesn't require simultaneous delivery.`],
        ["Count an honest overlap", `A **quorum** is a group large enough to support a decision. For a simple majority-based crash-tolerant system with f crashes, 2f + 1 replicas allow f + 1 to remain. Byzantine replicas may vote inconsistently, so a small overlap could consist entirely of liars.

For **Practical Byzantine Fault Tolerance (PBFT)** in the standard minimal configuration, let f be the largest number of faulty replicas allowed and n the total.

= n = 3f + 1   •   commit quorum = 2f + 1

Suppose only D can lie. With A, B, C, D you need three matching commits. Compare the groups A B D and B C D. Their overlap is B and D. Even if D lies, B is honest. With the protocol's voting and view-change rules that honest overlap protects against conflicting commitments.

| Allowed faults f | Minimum replicas | Matching commits |
| 1 | 4 | 3 |
| 2 | 7 | 5 |
| 3 | 10 | 7 |

**Reverse question.** With 8 replicas, how many can be Byzantine under the usual PBFT bound? Subtract 1 to get 7, divide by 3 and round down. The answer is 2. Use the quorum formula above for exactly 3f + 1 replicas. Extra voting members require appropriately chosen thresholds.

> The 3f + 1 bound belongs to a particular family of protocols. Bitcoin counts work, so counting its computers this way gives the wrong answer.`],
        ["What a PBFT round does", `A **primary** is the current leader, and a **view** is the period under one leader. Clients submit signed requests. In a simplified normal round, replicas exchange authenticated messages.

1. **Pre-prepare.** The primary proposes an order number and request digest for this view.
2. **Prepare.** Backups check the proposal and share their matching votes. A valid pre-prepare plus 2f matching prepares from distinct backups establishes local preparation.
3. **Commit.** Prepared replicas send commit votes. A prepared replica with 2f + 1 matching commits, including its own, can execute when all earlier slots are complete.
4. **Reply.** The client waits for f + 1 matching replies from different replicas so at least one is honest.

If a primary stalls, replicas can start a **view change**. They carry evidence of prepared requests into the new view to protect earlier decisions. PBFT offers final decisions under its assumptions, but the all-to-all voting cost suits smaller known groups. The protocol relies on enough honest replicas, authenticated communication and suitable timing for progress.`]
      ],
      recap: [
        "Agreement, validity and termination are the three consensus checks.",
        "Arrival order can differ. Delivery order must agree.",
        "For minimal PBFT with one fault, remember 4 replicas, 3 commits, 2 client replies.",
        "Pre-prepare proposes a slot, prepare checks it, commit makes it safe to execute in order."
      ],
      quiz: [
        ["A ledger waits forever and never disagrees. What failed?", "Liveness, specifically termination."],
        ["Do reliable deliveries alone solve ordering?", "No. Both replicas might receive both messages but deliver them in opposite orders."],
        ["What stops a delivered message from being applied twice in atomic broadcast?", "The integrity requirement, typically implemented with message identifiers and duplicate checks."],
        ["A minimal PBFT network should tolerate two Byzantine replicas. Give its size and commit quorum.", "3 × 2 + 1 = 7 replicas. Each commit quorum contains 2 × 2 + 1 = 5 votes."],
        ["Why does a five-vote quorum in a seven-member group overlap another by at least three?", "5 + 5 − 7 = 3. With at most two faulty members, at least one shared voter is honest."],
        ["What does a view change replace?", "The primary. Evidence from the earlier view helps preserve safety."]
      ],
      exam: [
        [15,"Explain distributed consensus, atomic broadcast and how PBFT handles one Byzantine replica.", `### Consensus and broadcast
Consensus selects a common value. Agreement forbids conflicting decisions by correct nodes, validity limits allowed values and termination guarantees an eventual decision under the assumptions. Safety prevents incompatible decisions. Progress also needs suitable communication conditions.

Atomic broadcast supplies a reliable, duplicate-free sequence. A correct sender's message is eventually delivered, delivery spreads to all correct replicas, and their delivery order agrees. Thus two gates process the same competing ticket transfers in the same order. With a deterministic application and identical initial state, they reach the same owner.

In a standard crash model, deciding the first atomically delivered proposal gives consensus. Repeated consensus over reliably distributed batches can provide total order.

### PBFT example
A Byzantine node may send different claims to different peers. With f = 1, PBFT uses 3f + 1 = 4 replicas. A leader proposes a request and sequence number in pre-prepare. Backups check and exchange prepares. A prepared replica broadcasts a commit. Once prepared and holding 3 matching commits, it executes in sequence. The client accepts 2 matching replies from distinct replicas.

Two groups of three among four share at least two members, including one honest member. This overlap, together with the protocol's voting rules, protects safety. A view change replaces a stalled leader and carries forward evidence. PBFT provides finality under its assumptions but all-to-all communication limits scale.`, "Chapters 1 and 2 allocate 20 marks together. This answer unites their core ideas."],
        [5,"A PBFT system must handle three Byzantine replicas. Calculate the minimum size, commit threshold and overlap.", `For a minimal PBFT deployment let f = 3.

= Replicas = 3 × 3 + 1 = 10
= Commit threshold = 2 × 3 + 1 = 7
= Minimum overlap = 7 + 7 − 10 = 4

Only three replicas can be faulty, leaving at least one honest replica in the overlap. Together with PBFT's voting rules, this protects decisions. Even if all three faulty replicas stay silent, seven remain.`, "A small calculation turns Byzantine tolerance into a concrete example."],
        [5,"Distinguish consensus from atomic broadcast with one example.", `Consensus chooses one valid value that all correct participants decide on. Atomic broadcast delivers a stream of messages reliably and in a common order, with no fabricated or repeated delivery. A vote choosing the next block is one consensus decision. Agreeing on a sequence of batches gives every replica the same transaction queue. If a ticket is transferred twice, that shared order lets every replica accept the same eligible transfer and reject its competitor.`, "Directly covers both named distributed computing topics."]
      ]
    },
    {
      title: "Cryptographic building blocks",
      why: "What lets strangers check a payment, a lottery result or a private claim?",
      lessons: [
        ["Give each tool one job", `Take a digital mark sheet. The examiner wants to catch edits, the university wants to certify it, and a recruiter needs to know only whether the student passed. These are three different problems.

| Tool | The question it answers | Example |
| Hash | Does this match a trusted fingerprint? | Check the PDF |
| Digital signature | Did the key holder approve these data? | University certifies the marks |
| Encryption | Who can read the contents? | Only the intended recipient |
| VRF | Is this privately computed draw correct? | Choose an examiner by lottery |
| Zero-knowledge proof | Is the claim valid without revealing the secret? | Prove a pass without showing the score |

A **cryptographic primitive** is a basic tool used by larger protocols. The highest-weight chapter rewards knowing exactly what each tool provides and one thing it leaves out.`],
        ["Hashes and their different properties", `Write **H(m)** for the digest of message m. The input may be a word or a whole file. A given hash function is deterministic, produces a fixed-size digest and is quick to evaluate. SHA-256, for example, produces 256 bits. Changing a small detail typically changes many output bits.

- **Preimage resistance.** Given a particular digest, finding an input that matches it should be computationally infeasible.
- **Second-preimage resistance.** Given one particular document, finding a different document with its digest should be infeasible.
- **Collision resistance.** Finding any two distinct inputs with the same digest should be infeasible. Many possible files map to finitely many fingerprints, so collisions exist. The property concerns the effort of finding one.
- **Puzzle friendliness.** When a puzzle starts with a fresh unpredictable value, it should be difficult to choose remaining data so the digest falls inside a small target range. Checking a proposed answer still takes a quick hash evaluation. This supports proof of work.

**Memory test.** A digest is fixed in the first case, a document in the second, and neither document in the third. The puzzle case asks for a digest in an allowed range.

A public hash by itself gives no assurance of authorship. Anyone can replace a file and its unprotected digest together. Compare with a trusted commitment, such as a signed digest.`],
        ["How four transactions fit under one root", `A **Merkle tree** hashes transactions at the leaves and combines pairs of hashes up to one **Merkle root**. The symbol ∥ means “place these bytes next to one another”. Let A, B, C and D be transaction digests.

\`\`\`
             H(L ∥ R)
             /      \\
      L = H(A ∥ B)   R = H(C ∥ D)
           /  \\           /  \\
          A    B         C    D
\`\`\`

To check B's inclusion, you need B, its sibling A, the other subtree R and the order of each pairing. Compute H(A ∥ B) and combine it with R. Compare the result with the trusted header's root. You used two sibling hashes, without the data for C and D.

For eight leaves, follow three levels and supply three sibling hashes. A balanced tree needs about log₂(n) such hashes for n leaves. That simply means count how many times you halve the leaf count to reach one.

> The root summarizes transactions **inside** a block. The previous-header hash connects **between** blocks. Inclusion alone does not prove every transaction was valid.`],
        ["One key pair, two different uses", `In **symmetric encryption** both sides share a secret key. In **public-key cryptography**, a public key can be distributed while its corresponding private key stays secret. Use a scheme designed for the job.

| Task | First action | Second action |
| Confidential message to Ana | Encrypt using Ana's public key | Ana decrypts with her private key |
| Message signed by Riya | Riya signs with her private key | Anyone checks using Riya's public key |

### A signature in three steps
1. Generate a signing key pair and make the public verification key available through a trusted link to the signer.
2. The signer applies a signature algorithm to the message using the private key. Typically a digest is computed as part of signing.
3. A verifier supplies the message, signature and public key to the verification algorithm. It returns accept or reject. Editing a signed amount should invalidate the signature.

Signatures support **integrity**, **authentication** of the signing key and evidence against later denial (**non-repudiation**) when identity and key custody are established. They cannot by themselves connect a pseudonym to a real person or hide the amount. Signing is a distinct operation from encryption.

In Bitcoin, the wallet keeps signing keys. Nodes check that the spend satisfies the old output's conditions. The network still checks that the output is unspent.`],
        ["A lottery anyone can verify", `A **verifiable random function (VRF)** gives a pseudorandom result and a proof. Imagine a private draw to select one student for a presentation. A student can check their own eligibility privately, then show convincing evidence when selected.

1. The protocol fixes a round input such as a seed and round number. Each eligible participant already has a registered key.
2. Each participant uses a secret key and that input to get an output and a proof.
3. Selection depends on the output and the protocol's rule. A selected participant can show the proof.
4. Others use the public key, input and proof to verify the result.

For a given key and input, a valid output is unique. Before disclosure it should look unpredictable to outsiders. Repeating the same draw with the same key and input gives the same result. Fair selection also needs sound rules for registering keys, choosing seeds and weighting participants.

Algorand uses a VRF for stake-weighted selection. Compare a signature, which shows approval of a message, with a VRF proof, which lets others verify the pseudorandom output.`],
        ["Prove a claim while keeping its evidence private", `A **zero-knowledge proof (ZKP)** lets a prover convince a verifier that a statement holds without revealing extra information about the underlying secret, the **witness**.

For a job application, the public statement might be “I hold a university-certified score of at least 60.” The witness includes the actual score and credential. The proof must check the university's certification as well as the threshold. Otherwise the student could simply pick a made-up score.

- **Completeness.** An honest student with a valid witness should pass the check.
- **Soundness.** A false claim should be accepted only with negligible probability under the system's assumptions.
- **Zero knowledge.** The verifier learns no additional secret information beyond what the public statement implies.

An **interactive** proof uses exchanges between prover and verifier. A **non-interactive** proof can be sent once and verified later under its setup assumptions. That helps on a blockchain where many nodes check the same proof.

A shielded Zcash transfer uses this idea to demonstrate that spending rules hold while keeping sensitive details private. Chapter 7 explains how the ledger can still spot repeated spending.`]
      ],
      recap: [
        "A hash checks a fingerprint, a signature checks approval and encryption controls reading.",
        "Collision resistance concerns two distinct messages. Puzzle friendliness concerns an output target.",
        "Merkle roots summarize a batch. Hash pointers link the batches.",
        "Sign with the sender's private key. Verify with the sender's public key.",
        "A VRF result is predictable to the key holder and verifiable once proved.",
        "Zero knowledge requires completeness, soundness and privacy of the witness."
      ],
      quiz: [
        ["How many bits are in a SHA-256 digest of a two-page PDF?", "256 bits, the same length as the digest of a two-word message."],
        ["Which hash property starts with a particular signed document and seeks to rule out a matching substitute?", "Second-preimage resistance. Collision resistance covers the more general choice of both inputs."],
        ["What is the root of a Merkle tree?", "A single digest that commits to an ordered collection of leaves through repeated hashing of pairs."],
        ["With 16 leaves in a balanced binary Merkle tree, how many sibling hashes are needed for one proof?", "Four. The levels go 16 → 8 → 4 → 2 → 1."],
        ["Whose key checks a signed exam result?", "The issuer's public verification key, authenticated as belonging to that issuer."],
        ["What can a valid signature leave public?", "The entire signed message. Confidentiality is a separate goal."],
        ["If a VRF is run twice on the same input with the same key, what changes about the output?", "Nothing. The output is unique for that key and input."],
        ["Which proof property stops a dishonest student from convincingly claiming a false score threshold?", "Soundness."],
        ["What does witness mean in a proof?", "The private information that establishes the public claim, such as a certified score."]
      ],
      exam: [
        [15,"Explain the cryptographic primitives in a blockchain, giving one use of each.", `### Hashes and commitments
A cryptographic hash maps an arbitrary message to a deterministic, fixed-size digest. SHA-256 yields 256 bits. Preimage resistance concerns finding a message for a chosen digest. Second-preimage resistance concerns a substitute for a given message. Collision resistance concerns finding any two distinct messages with equal digests. Puzzle friendliness supports proof of work by making a fresh target puzzle expensive to satisfy but cheap to check.

A block header stores a hash of its predecessor. A Merkle tree repeatedly hashes pairs of transaction digests into one root. A changed transfer alters its path to the root and breaks consistency with the accepted header. A short branch proves inclusion against a trusted root.

### Public keys and signatures
A private signing key authorizes a message. Anyone with the associated public key can check the message and signature. This supports authentication and integrity. Encryption for confidentiality instead uses the recipient's encryption key. A valid payment signature still requires a separate unspent-output check.

### Verifiable randomness
A VRF takes a secret key and public input and produces a pseudorandom result with proof. A verifier uses the public key to check that result. Unique results for each key and input enable verifiable draws such as Algorand committee selection.

### Zero knowledge
The prover establishes a statement while keeping the witness private. Completeness lets valid proofs pass, soundness restricts false claims, and zero knowledge protects the witness. Zcash uses short proofs to check shielded transactions. These primitives support integrity, authorization, selection and privacy. Consensus still determines transaction order.`, "Chapter 3 carries 15 marks, the largest allocation. This single practice task spans its full list."],
        [5,"Differentiate collision resistance and puzzle friendliness. Give a blockchain use for each.", `Collision resistance means finding two different inputs whose digests are identical should be computationally infeasible. This supports a Merkle commitment because substituting a different transaction history should change the committed root.

Puzzle friendliness applies to a fresh challenge. Satisfying a small allowed output range should require substantial effort, while checking a candidate is quick. Bitcoin uses this asymmetry for proof of work.

The first property protects a commitment to data. The second supports verifiable work.`, "Both properties are named individually in the highest-weight chapter."],
        [5,"How does digital signing differ from public-key encryption?", `For signing, the sender uses a private signing key on a message. A verifier checks the signature with the sender's public key. An edit to the signed data should fail verification. The message can remain public.

For encryption, a sender uses the recipient's public encryption key. The recipient's private key allows decryption. This controls who reads the data. Encryption alone need not authenticate the sender.

For example, a Bitcoin spend needs proof of authorization that all nodes can verify. A private report instead needs confidentiality.`, "Covers the distinction between public-key uses in chapter 3."],
        [5,"Explain the three requirements of a zero-knowledge system with an example.", `A prover establishes a claim without exposing the witness. Suppose the claim is that a privately held, university-certified mark exceeds a cutoff. Completeness lets an honest qualifying applicant succeed. Soundness makes successful false claims negligibly likely. Zero knowledge hides the underlying mark beyond the truth of the claim. In a shielded payment a similar proof can establish valid spending conditions while concealing transaction details.`, "Links the 15-mark primitives chapter to privacy applications in chapter 7."]
      ]
    },
    {
      title: "Blockchain 1.0 · Bitcoin",
      why: "Follow a payment from your wallet to a confirmed block and see where each check belongs.",
      lessons: [
        ["Spend a note and get change", `A **cryptocurrency** is digital value whose transfers are governed by cryptographic checks and shared protocol rules. Bitcoin is both a network and the name commonly used for its currency, BTC. One bitcoin is 100 million **satoshis**, or sats.

The network keeps track of **unspent transaction outputs (UTXOs)**. Think of separate notes in a wallet. If you have one ₹100 note and buy a ₹60 book, you hand over the whole note and receive change. A Bitcoin transaction similarly consumes whole old outputs and creates new ones.

Suppose Riya controls one output worth 10,000 sats. Her wallet wants to pay a bookshop 6,000 sats and leave a fee of 200 sats.

\`\`\`
Input                          New outputs
old output 10,000  ─┬──► shop       6,000
                    └──► Riya       3,800
          difference ──► fee          200
\`\`\`

= Change = 10,000 − 6,000 − 200 = 3,800 sats
= Fee = total inputs − total outputs = 10,000 − 9,800 = 200 sats

An **input** identifies an earlier output by transaction ID and position. It supplies evidence needed to spend it. An **output** states an amount and a locking condition. Once the transaction is confirmed, the old 10,000-sat output is spent. Riya's 3,800 is a new UTXO. The fee is the difference and can be claimed by the miner.

> The wallet manages keys and tracks spendable outputs. The ledger records the transfers. A signature authorizes a spend but cannot turn one old output into two independent inputs for different purchases.`],
        ["Read Bitcoin Script as a lock", `**Bitcoin Script** is a small stack-based language used to check spending conditions. A stack behaves like a pile of books. Push adds one to the top and pop removes the top one. Script operates on these values with instructions called opcodes. It has limited control flow and no general looping, which helps bound validation work.

### Classic pay-to-public-key-hash (P2PKH)
The earlier output says “Show a key matching this hash and a valid signature from that key.” The spender supplies a signature and public key. The classic lock reads as follows.

\`\`\`
OP_DUP OP_HASH160 <expected key hash>
OP_EQUALVERIFY OP_CHECKSIG
\`\`\`

1. **OP_DUP** copies the top public key.
2. **OP_HASH160** hashes the copy. The original is still available.
3. The script pushes the expected public-key hash stored in the old output.
4. **OP_EQUALVERIFY** requires the two hashes to match.
5. **OP_CHECKSIG** verifies the transaction signature using the original public key.

The first check identifies the expected key. The second checks authorization. A successful script satisfies that spending condition. Other transaction rules still apply.

**Multisignature** can require two approvals from three treasurers. A **timelock** can delay eligibility until a specified time or block height. These are examples of useful conditions without general-purpose application code.`],
        ["From wallet to confirmation", `1. **Construct and sign.** The wallet selects UTXOs, creates recipient and change outputs and signs the required transaction data.
2. **Relay.** Peers check syntax, inputs, scripts, values and their own relay policies. Eligible unconfirmed transactions wait in each node's local **mempool**. Different nodes can have different pending pools.
3. **Assemble.** A miner chooses compatible transactions and adds a **coinbase transaction** that can claim the block subsidy plus fees. The miner computes the Merkle root. A Bitcoin header contains version, previous-header hash, Merkle root, time, encoded target and nonce.
4. **Prove work.** The miner varies a nonce and other permitted candidate data until the header hash, interpreted as a number, is at most the target. A smaller target means fewer valid results. Bitcoin uses double SHA-256 for this header proof.
5. **Verify.** Peers check the proof of work and all block rules. A miner cannot force a node to accept an invalid transaction by doing more work.
6. **Confirm.** A transaction in the active chain gets one confirmation in its own block. Each subsequent block adds one. Three blocks after inclusion means four confirmations.

The target adjusts every 2,016 blocks on Bitcoin mainnet toward an average interval of about ten minutes. This is an average, so the next block has no exact arrival time.`],
        ["Forks, incentives and the limits of mining", `If two valid blocks extend the same parent almost together, nodes may temporarily see different tips. This is a **fork**. Each node selects the valid branch with the greatest accumulated proof of work. A later block can settle the tie. A former tip that drops out is a **stale block**. Its non-conflicting transactions may be included again.

Thus Bitcoin has **probabilistic finality**. Under ordinary connectivity and an honest majority of mining power, deeper confirmations give greater confidence. A confirmation is evidence of inclusion, with some risk of reorganization.

**Mining pools** combine work and share payouts so individual miners receive steadier income. Concentrated pool control can threaten decentralization. The **block subsidy** creates new coins according to protocol rules and halves every 210,000 blocks. Transaction fees also contribute to the miner's reward.

| Challenge | Response | Remaining cost |
| Two payments use one output | UTXO checks plus consensus on history | Recipients wait for confidence |
| Open network with cheap identities | Tie block production to work | Electricity and specialized equipment |
| Slow, limited block space | Batch payments or settle channel updates later | More coordination and channel liquidity |
| Visible transaction graph | Reduce unnecessary address reuse | Activity may still be linked |`],
        ["How other systems redesign consensus", `Proof of work (PoW) gives influence through computing effort. Proof of stake (PoS) assigns protocol roles using committed stake. Both still need validation and rules to choose or finalize a history.

| Feature | Bitcoin PoW | Ethereum-style PoS |
| Resource | Computation and energy | Staked coins |
| Proposer | Miner finding valid work | Protocol-selected validator |
| Other participants | Nodes validate and miners build on a tip | Nodes validate and validators vote through attestations |
| Incentives | Subsidy and fees, cost of wasted work | Rewards, missed rewards, penalties and slashing for certain misconduct |
| Settlement | Increasing confidence with chain work | Checkpoints finalized by sufficient stake votes under protocol rules |
| Concern | Power consumption and pool concentration | Stake concentration and more complex voting rules |

A PoS validator **attests** by voting on the chain. **Slashing** removes some stake for specified violations such as incompatible votes. Different PoS designs use different penalties. PoS avoids competitive hashing, though validation still consumes resources.

Other designs include **delegated proof of stake**, where holders elect a smaller producer group, and **proof of authority**, where approved operators propose or validate blocks. Fewer known participants can make agreement faster, with greater dependence on selection and governance. A known committee can also run a BFT voting protocol. Naming the resource alone does not explain how agreement is reached.`]
      ],
      recap: [
        "Every consumed output is spent in full. Change is a fresh output.",
        "Input sum minus output sum is the fee for an ordinary transaction.",
        "Script checks spending conditions. Consensus settles the order.",
        "A valid Bitcoin branch wins by cumulative work.",
        "A miner proposes a block and each full node checks it."
      ],
      quiz: [
        ["What does UTXO stand for?", "Unspent transaction output."],
        ["Inputs total 15,000 sats. The merchant gets 9,000 and change is 5,500. What fee remains?", "15,000 − 9,000 − 5,500 = 500 sats."],
        ["Which Bitcoin transaction can collect subsidy and fees?", "The coinbase transaction at the start of a block."],
        ["Why does P2PKH duplicate the public key?", "One copy is hashed to compare with the expected identifier. The other is kept for checking the signature."],
        ["What happens to proof-of-work difficulty when the target falls?", "Difficulty rises because fewer digest values satisfy the test."],
        ["A transaction entered block 101 and the tip is 105. How many confirmations?", "105 − 101 + 1 = 5, counting the inclusion block."],
        ["Can greater accumulated work make an invalid transaction acceptable?", "No. Full nodes compare accumulated work only among valid branches."],
        ["What does slashing mean?", "A protocol penalty that removes some staked funds for specified validator misconduct."]
      ],
      exam: [
        [15,"Trace a Bitcoin payment through a peer-to-peer network. Explain the roles of Script, mining and fork choice.", `### Transaction and authorization
Bitcoin represents spendable value by UTXOs. Each input references an earlier unspent output. A wallet spending 10,000 sats can create a 6,000-sat shop output and 3,800-sat change, leaving 200 sats as a fee. The old output is consumed in full.

Script checks the spend. In classic P2PKH, the spender supplies a signature and public key. The locking script duplicates and hashes the public key, compares the result with the expected hash and verifies the signature. Nodes also check unspent status and value conservation.

### Propagation and mining
The signed transaction travels between peers. Nodes validate it and may retain and relay it. A miner chooses eligible transactions, adds a coinbase transaction for allowable subsidy and fees, and computes the Merkle root. The block header also references the previous header.

Proof of work requires a header hash within the target. A miner changes candidate data to meet it. Peers can check the proof quickly and independently validate every transaction before accepting the block.

### Agreement
Competing valid tips can appear because messages travel at different speeds. Nodes follow the valid branch with the greatest accumulated work. Inclusion gives one confirmation, and later blocks increase confidence under normal assumptions. Signatures authorize spending, the UTXO rules reject reuse and consensus determines the accepted order. The trade-offs include energy consumption and a settlement delay.`, "Covers several named course outcomes and combines Bitcoin with cryptographic checks."],
        [5,"Compare proof of work and proof of stake.", `| Basis | Proof of work | Proof of stake |
| Influence | Computing effort | Committed stake under protocol rules |
| Block proposal | Successful work proof | Selected validator |
| Cost of misconduct | Wasted work and resources | Possible penalties or slashing in designs such as Ethereum |
| Settlement example | Bitcoin chooses the valid chain with greatest cumulative work | Ethereum uses votes and finalized checkpoints |
| Main concern | Energy demand and mining concentration | Concentration of stake and voting complexity |

Both mechanisms still require nodes to validate blocks independently.`, "Both appear under Blockchain 1.0 and support the alternative-mining outcome."],
        [5,"Describe Bitcoin Script and two uses beyond a simple payment.", `Script is a stack-based language that sets conditions for spending an output. The spender supplies the required data, and validators execute the checks. In P2PKH, the public-key hash must match the stored value and the signature must verify. Limited control flow helps keep verification bounded. A 2-of-3 multisignature condition can require two committee approvals. A timelock can delay spending until an agreed time or block height.`, "Script appears explicitly in both the Bitcoin chapter and course outcomes."]
      ]
    },
    {
      title: "Blockchain 2.0 · Ethereum",
      why: "Can a program release a deposit only when a book has been returned?",
      lessons: [
        ["A contract is a program with memory", `An **Ethereum smart contract** is code and persistent state at a blockchain address. Imagine a library agreement with three states, “deposit held”, “book returned” and “deposit released”. A permitted call can move it to the next state. Subsequent calls see the new state.

1. Write a contract in a language such as **Solidity**. Compile it to bytecode and deploy it through a transaction.
2. A user signs a transaction calling a function. A contract can call another contract during execution.
3. The **Ethereum Virtual Machine (EVM)** executes the code. Given the same starting state, transaction and block context, validating nodes must obtain the same result.
4. **Gas** measures computational work. Fees are paid in ether (ETH), the native coin. A top-level execution that runs out of gas reverts its contract changes while still charging for the gas used.

The program needs a call to run. It cannot look at the library desk and see a book. An authorized librarian or a trusted external data source called an **oracle** must supply that event.`],
        ["Read a tiny Solidity program", `This example records whether the librarian has confirmed a return. It deliberately handles no money.

\`\`\`
contract BookReturn {
    address public librarian;
    bool public returned;

    constructor() {
        librarian = msg.sender;
    }

    function confirm() external {
        require(msg.sender == librarian);
        require(!returned);
        returned = true;
    }
}
\`\`\`

- An **address** identifies an account. A **bool** stores true or false and defaults to false here.
- The **constructor** runs once on deployment. It records the deploying caller as librarian. **msg.sender** identifies the immediate caller.
- **external** allows a call from outside this contract. **require** checks a condition and reverts the call if it fails. **!returned** means “still unreturned”.
- A student calling confirm fails the first check. The librarian's first call succeeds. A second librarian call fails the second check. Public state variables get automatic read functions.

A useful **invariant** is a condition that should remain true through all permitted operations. Here, once the return is recorded, it cannot switch back to false. An exam answer can trace these three test cases even without writing Solidity.`],
        ["Turing completeness and verification", `A **Turing-complete** language can express general computation in principle given unbounded time and memory. Ethereum supports general programming, including loops, subject to the gas and resource limits of each execution.

| Feature | Bitcoin Script | Ethereum smart contracts |
| Main task | Authorize spending an output | Run application logic and update state |
| Control flow | Restricted, no general loops | Functions, loops and calls |
| State model | UTXOs carry spending conditions | Contract storage persists at an address |
| Resource limit | Script and block rules | Gas metering and block limits |
| Example | Require two signatures | Maintain a lending register |

**Why correctness is hard.** Code can follow many branches, interact with other contracts and receive calls in surprising orders. One cannot decide termination for every arbitrary general program. Gas bounds one execution, but says nothing about whether its result matches the intended business rule.

Write a precise specification, test normal and exceptional cases, review the code and formally verify selected properties where practical. For a deposit, a useful property is “a deposit can be released at most once.” A proof of the wrong specification can still miss the real problem.`],
        ["Code, agreements and tokenization", `**Automating an agreement.** Parties first agree who can confirm a return, when repayment is due and how disputes are handled. A program can hold a deposit and permit release once an authorized return record exists. A damaged-book dispute needs evidence and judgment outside the simple rule. An oracle can report an incorrect event. Successful execution alone cannot establish every legal requirement.

**Tokenization** represents a unit of value, right or asset as a digital token. A smart contract can record who holds each token and under what conditions it transfers.

- A **native coin** belongs to the network itself, such as ETH. A **token** may be created by a contract on that network.
- **Fungible** units are interchangeable, as with identical library credits. ERC-20 is an Ethereum interface for these.
- **Non-fungible** tokens have distinct identifiers, as with individual numbered tickets. ERC-721 is one standard. A token's connection to an external asset depends on the issuer and supporting arrangements.
- In an **initial coin offering (ICO)** a project offers tokens to raise funds. A proposal describes intended use and allocation, a sale accepts contributions, and participants receive tokens according to the rules. A token does not automatically imply company equity. Risks include false promises, software errors and failure to deliver the project.`]
      ],
      recap: [
        "Smart contract = code plus state at an address.",
        "The EVM runs code, gas measures work and ETH pays fees.",
        "General computation still has a per-execution gas limit.",
        "An oracle supplies an external fact and introduces a trust assumption.",
        "Fungible credits can be exchanged one for one. Numbered tickets have distinct identities."
      ],
      quiz: [
        ["What is the EVM?", "The Ethereum Virtual Machine, the execution environment for Ethereum contract bytecode."],
        ["Why does the book-return contract reject a second successful caller?", "After the first success, returned is true, so require(!returned) fails."],
        ["Can a contract read a real-world delivery status by itself?", "It needs an on-chain report, for example from an oracle or authorized participant."],
        ["Does gas prove contract correctness?", "No. Gas bounds resources. A program can finish within the limit and still apply the wrong business rule."],
        ["Which token standard suits distinct numbered passes?", "ERC-721 is one suitable non-fungible token standard."],
        ["What does ICO stand for?", "Initial coin offering, a fundraising sale of tokens."]
      ],
      exam: [
        [5,"Compare Bitcoin Script and Ethereum smart contracts. Why does Ethereum use gas?", `Bitcoin Script checks conditions on a UTXO, such as a required signature. Its stack operations and restricted control flow help keep validation bounded. Ethereum contracts use EVM bytecode, persistent storage, function calls and loops for applications such as a deposit register. They support general computation in principle. Gas meters execution so a transaction cannot consume unlimited network resources. Exhausting the transaction's gas reverts its contract updates while charging for the work used.`, "The syllabus allocates 5 marks to Ethereum and explicitly asks for this comparison."],
        [5,"Explain how a smart contract can automate part of an agreement and identify two verification challenges.", `A library can hold a deposit under code that accepts a return confirmation from an authorized librarian. It checks the caller, verifies that the deposit is still held and permits release once. The updated state records completion.

One verification problem is showing that all possible call sequences preserve the single-release rule. Tests, review and formal verification of that property help. Another problem is that an incorrect external report can trigger the wrong action despite correct code. The parties need agreed reporting and dispute procedures for issues such as damage.`, "Directly addresses legal agreements and verification challenges in chapter 5."],
        [5,"Define tokenization and ICOs using a campus festival example.", `Tokenization records rights or units as digital tokens. A festival could issue interchangeable food credits using a fungible token and unique seat passes using non-fungible tokens. A contract tracks balances or ownership and enforces transfer rules. An ICO is a fundraising offer of tokens, for example selling future service credits to fund a platform. A token holder's rights depend on the terms and the issuer's ability to deliver. Project failure and software errors are risks.`, "Tokenization and ICOs appear in the course objectives above the chapter table."]
      ]
    },
    {
      title: "Blockchain 3.0 · Hyperledger Fabric",
      why: "Two colleges share a certificate register but each wants control over who can change it.",
      lessons: [
        ["A network of known organizations", `**Hyperledger Fabric** is a modular, permissioned distributed ledger platform. Suppose a college issues degrees, a university approves them and employers check their status. They want shared records, known participants and rules such as “both the college and university must approve a new degree.”

| Component | Job in the network | Certificate example |
| Organization | Governs members and policies | College or university |
| Certificate authority (CA) | Issues digital identity certificates | Gives a registrar a credential |
| Membership Service Provider (MSP) | Defines which identities and roles the network trusts | Recognizes the registrar's organization |
| Client application | Submits a proposed transaction | Requests degree issue |
| Peer | Maintains ledger copies and validates blocks | Stores degree history |
| Endorsing peer | Simulates proposed changes and signs results | Approves an issue proposal |
| Ordering service | Establishes transaction order and forms blocks per channel | Puts submissions in one sequence |

Identity certificates identify network members. The degree certificate is the asset the application manages. Keeping those two meanings separate makes the example easier to follow.

A **smart contract** holds business rules. **Chaincode** packages one or more smart contracts for deployment. An **endorsement policy** states which organizations' signatures must support the same proposed result. A valid identity alone gives no automatic right to modify a record.`],
        ["Two views of a ledger and two privacy tools", `Fabric peers on a channel maintain two linked views.

- The **blockchain log** records ordered transactions and their validation status. It answers “What happened over time?”
- The **world state** is a database holding the latest values of keys updated by valid transactions. It answers “What is true now?” It can be rebuilt from the ledger.

Suppose degree D17 is issued, then corrected. Both accepted events remain in the log. A world-state query returns the corrected version.

A **channel** separates an entire ledger and its transactions among a subset of organizations. A **private data collection** restricts particular values to an authorized subset within a channel. Other channel members can see a hash commitment. For example, members can share graduation status while restricting detailed marks.

> Use a channel for a separate conversation. Use a private collection for a confidential attachment inside an existing conversation.`],
        ["Draw execute → order → validate", `Fabric separates tentative execution from final application. Practise this diagram once from memory.

\`\`\`
Client via gateway
    ↓ proposal
Endorsing peers   → simulate and sign
    ↓ matching endorsements
Ordering service  → sequence into blocks
    ↓ block
Channel peers     → validate and commit
    ↓
Status event      → client
\`\`\`

1. **Execute and endorse.** The client proposes a change. Endorsing peers check permissions and simulate chaincode. The result includes a **read set** of keys and versions used and a **write set** of proposed changes. Peers sign the result. The database has not changed yet.
2. **Order.** The application and gateway gather matching endorsements. The ordering service sequences submitted transactions into blocks for the channel. It does not run the business logic.
3. **Validate.** Each committing peer checks the endorsement policy and whether the recorded read versions are still current. The version test is a **multiversion concurrency control (MVCC)** check.
4. **Commit.** Peers append the block, including transactions flagged invalid. Only valid writes update world state. The client can check the commit result.

### Why an endorsed update can still fail
Two clerks read degree D17 at version 4. One corrects the name. One changes the grade. Both get endorsements for edits based on version 4. The name correction is ordered first and succeeds, creating a newer version. The grade edit now refers to stale data. Peers mark it invalid. The clerk must read the updated record and propose the change again. This prevents a silent overwrite.`],
        ["What plug-and-play means", `Fabric lets a consortium configure components to meet its rules. For example, it can choose membership policies, require endorsements from selected organizations, use LevelDB or CouchDB for world state and select a supported ordering mechanism.

**Raft** uses leader-based replication and tolerates crashes while a majority can communicate. Three orderers can tolerate one crash. For malicious orderers, Fabric v3.0 introduced a **BFT** ordering option based on SmartBFT. Four orderers in a minimal BFT configuration can tolerate one Byzantine orderer. These guarantees refer to the ordering group. Business approvals still depend on peer endorsements.

| Point | Bitcoin | Fabric |
| Participation | Open | Defined membership |
| Agreement | Proof of work and chain selection | Configured ordering plus peer validation |
| Logic | Spending scripts | Chaincode and policies |
| Data | Public transaction history | Channels and private collections |
| Rewards | Native BTC mining incentives | No native mining reward required |

The main trade-off is governance. Members can enforce fine-grained access but must agree who admits new participants, changes policies and manages certificates. “Blockchain 3.0” here is the course's chapter label. Fabric serves a different use case from a public payment chain.`]
      ],
      recap: [
        "A CA issues identity certificates. An MSP defines trusted membership.",
        "Endorsers simulate, orderers sequence and committing peers check.",
        "Endorsement is provisional. Only valid transactions change world state.",
        "The log records history and the state database serves current values.",
        "Channels separate ledgers. Collections restrict selected values."
      ],
      quiz: [
        ["What is chaincode?", "A deployment package containing smart contract logic in Fabric."],
        ["Who decides whether the college, university or both must sign?", "The endorsement policy specifies which organizations' endorsements are required."],
        ["Does the ordering service run chaincode for each transaction?", "No. Endorsing peers simulate chaincode. Orderers establish the transaction sequence and form blocks."],
        ["Why might an endorsed transaction fail after ordering?", "A key it read may have changed version, causing an MVCC conflict. Validation also checks endorsement policies."],
        ["Where does an invalid ordered transaction appear?", "It remains in the block with an invalid flag. Its proposed writes do not update world state."],
        ["How could two organizations keep one price private within a wider channel?", "Use a private data collection shared by the authorized organizations. Other channel members receive a hash commitment."],
        ["Which failure model does Raft handle?", "Crash failures. Byzantine behavior requires a different model."]
      ],
      exam: [
        [15,"Design a permissioned degree register in Fabric. Show the transaction flow and compare its trust model with Bitcoin.", `### Architecture
Fabric lets identified organizations maintain a shared ledger. The college and university operate peers and agree on policies. Certificate authorities issue identity credentials. MSPs define trusted identities and roles. A channel carries the register, while a private collection can restrict detailed marks. Chaincode implements operations such as issue and correct. The endorsement policy requires both organizations.

### Flow
= Client → endorsing peers → ordering service → validating peers → commit status

1. A registrar submits a signed issue request. Endorsers simulate chaincode without changing the ledger. They sign matching read and write sets.
2. The application gathers endorsements through a gateway. The ordering service gives the transactions a common order and packages blocks.
3. Peers check required signatures and compare read versions with current versions. If two corrections used the same version, the later one may be stale.
4. Peers append the block and mark invalid transactions. Only valid updates reach world state. The registrar checks the result. The blockchain log preserves history while the state database gives the latest record.

### Trust and trade-off
Fabric can configure Raft for crashes or BFT ordering in supported versions for malicious faults. Bitcoin uses an open peer network, proof of work and a native reward. Fabric relies on known identities, governance, endorsement and ordering rules. It can restrict data and avoid competitive mining, at the cost of managing membership and trusting the configured fault thresholds.`, "Combines the 10-mark Fabric chapter with identity, consensus and public-chain comparisons."],
        [5,"What makes Fabric a plug-and-play platform?", `Fabric separates membership, business logic, agreement and storage. MSPs configure trusted identities. Organizations define endorsement policies and deploy business rules as chaincode. The ordering service can use Raft for crash faults or, from Fabric v3.0, a BFT option for Byzantine faults. Peers can use LevelDB or CouchDB as their world-state database. This modularity lets a consortium tailor privacy, trust and performance to its application.`, "Directly matches the phrasing of chapter 6, allocated 10 marks across three hours."],
        [5,"Why can an endorsed Fabric transaction fail? Illustrate with an example.", `Endorsement signs a simulation against a particular state. It creates a read set with key versions and proposed writes. Suppose two requests both read key D17 at version 4. The orderers put the name correction first. When it passes validation, D17 receives a new version. The second request's read set is now stale, so the MVCC check fails. The invalid request remains recorded in the block, but its writes do not change world state.`, "Tests why execution, ordering and validation are separate mechanisms."]
      ]
    },
    {
      title: "Privacy, attacks and scaling",
      why: "Can everyone verify a payment while the amount and participants stay private?",
      lessons: [
        ["A nickname can still reveal a pattern", `Suppose every purchase in the canteen appears on a public sheet under the same nickname. People can link the purchases together. If the cashier later connects your name to the nickname, they can connect you to other entries.

**Pseudonymity** means activity is associated with an identifier such as an address instead of an explicit real name. **Anonymity** means an observer cannot distinguish the actor from others in a relevant group. **Unlinkability** means the observer cannot reliably connect separate events to the same actor. **Confidentiality** keeps particular data, such as an amount, secret.

A Bitcoin address is a pseudonym. The public transaction graph can reveal links. Simply changing an address cannot guarantee anonymity. A system could hide amounts while exposing a sender or hide senders while leaving amounts visible. Always identify exactly what the observer learns.`],
        ["Shielded transfers in Zcash", `A **zk-SNARK** is a zero-knowledge succinct non-interactive argument of knowledge. Break the name into jobs.

- **Zero knowledge** protects the private witness.
- **Succinct** means a short proof with efficient verification relative to the computation proved.
- **Non-interactive** means the verifier can check a supplied proof without a back-and-forth exchange.
- **Argument of knowledge** gives computational assurance that the prover knows a witness satisfying the required relation.

Imagine proving that a sealed voucher is genuine and unused without revealing its serial number to the public. A simplified **shielded Zcash payment** works as follows.

1. A private entry called a **note** represents value. The ledger records a **commitment**, a value binding the note's hidden details without openly displaying them. Note commitments are organized in a tree.
2. To spend, a user proves knowledge of a valid note in the committed set and satisfies authorization and value rules through proofs and associated transaction checks.
3. The payment reveals a **nullifier**, a unique spend marker derived from the note and secret information. Nodes reject a repeated nullifier. An outside observer should not be able to link that marker directly to the original hidden note.
4. New note commitments represent new private outputs. Recipients obtain encrypted note information. The network can check validity without seeing all the private details.

**The connection.** Bitcoin can publicly mark a known output spent. Shielded Zcash must flag reuse while hiding which private note was spent. The nullifier makes that possible.

Zcash also supports transparent activity. Shielding does not remove every source of identifying information, such as external records, timing or network metadata.`],
        ["Three threats to keep separate", `These are failures of identity, incentives or control over consensus. Each defense addresses a different assumption.

| Threat | Underlying problem | Impact and safeguards |
| Sybil attack | One actor appears as many independent identities | Distorts identity-based votes or a peer's view. Permissioned membership checks, peer diversity and weighting by work or stake reduce different parts of this risk. |
| Selfish mining | Strategic withholding of mined blocks may increase a group's relative reward under some conditions | Honest work may go stale and mining can concentrate. Faster block relay, fair tie handling and monitoring pool concentration help reduce incentives. |
| 51% attack in PoW | One party controls a majority of active hash power | Can threaten recent settlement and censor transactions. Decentralized mining and monitoring help reduce exposure. Waiting for confirmations helps against weaker reorganization risks but cannot cure sustained majority control. |

A mining majority can influence the order of valid history and could reverse its own recent payments. It cannot sign for an unrelated owner or force honest full nodes to accept coins created against the rules. A 51% figure describes work share in this example. Counting network identities gives the wrong measure.

> Remember “names, rewards, power.” Sybil concerns names, selfish mining concerns incentives and majority control concerns power. Selfish mining can matter even without a majority.`],
        ["Algorand selects a committee by stake", `**Algorand** uses pure proof of stake and Byzantine agreement. The idea is to let small, randomly selected groups speak for a much larger pool. Selection is weighted by eligible stake. Splitting a holding among many identities does not multiply its total expected influence.

1. **Propose.** Participants privately run a VRF on round-specific data. Eligible proposers can reveal a candidate block with proof of selection. This selection is called **cryptographic sortition**.
2. **Soft vote.** A selected committee helps narrow proposals to a candidate under the protocol's priority rules.
3. **Certify.** A fresh selected committee checks the candidate and votes. Sufficient certifying voting weight finalizes the block. If the round stalls, further agreement steps help recovery.

Proofs let peers verify eligibility. Frequent changes in committee membership reduce dependence on permanent leaders. Under the required honest-stake and network assumptions, a certified block gives finality without waiting for a longer mining chain. Smaller voting groups reduce message traffic. Concentrated stake and poor connectivity remain concerns.

> The VRF chooses eligible voters. Agreement rules turn their votes into a decision. A lottery by itself cannot decide which block is valid.`],
        ["Sharding divides the work", `In a fully replicated design, many validators repeat the same work. **Sharding** splits data or transaction processing across groups called shards. Local groups can process independent transactions in parallel.

Imagine separate registers for two campuses. Payments within campus A can finish while campus B processes its own. A transfer from A to B needs both sides to coordinate. Debiting A alone loses value. Crediting B alone creates value.

A design for **cross-shard atomicity** can temporarily reserve the required inputs, collect evidence that all required shards agree, and then commit everywhere or abort and release the reservations. OmniLedger is an example of research on shard committees and cross-shard commitment.

| Risk | Design response |
| Smaller groups are easier to dominate | Use sufficiently large committees, fair random assignment and periodic reshuffling |
| An actor can create many names | Use an identity or resource-based admission rule before assignment |
| Shards reach inconsistent decisions | Use verifiable evidence and a cross-shard commit protocol |
| Too many transfers cross shards | Account for added messages, latency and bottlenecks |

Algorand illustrates **selecting who votes**. Sharding illustrates **dividing what gets processed**. They are separate ideas. Neither removes every attack automatically. A well-designed shard still requires safe consensus, a sound assignment process and enough honest participation.`]
      ],
      recap: [
        "A pseudonym can be linked across events. Anonymity depends on what observers can infer.",
        "A commitment hides and binds a note. A nullifier flags reuse.",
        "Sybil concerns names, selfish mining concerns rewards and 51% concerns work.",
        "Algorand uses stake-weighted verifiable draws plus agreement.",
        "Sharding gains parallelism and needs cross-shard coordination."
      ],
      quiz: [
        ["Is an address with no printed real name enough for anonymity?", "No. Repeated use, public links and external records can still identify the user."],
        ["Expand zk-SNARK.", "Zero-knowledge succinct non-interactive argument of knowledge."],
        ["Which public value lets nodes reject a second spend of the same shielded note?", "A repeated nullifier."],
        ["What is the scarce resource in the Bitcoin 51% example?", "Active mining hash power. The number of node identities does not determine this threshold."],
        ["Can a majority miner authorize spending from someone else's key?", "No. Valid signatures or other required spending conditions still apply."],
        ["Which attack primarily exploits the gap between identities and independent people?", "A Sybil attack."],
        ["What does Algorand use for private, provable selection?", "A verifiable random function, with selection weighted by eligible stake."],
        ["Why must a transfer spanning two shards be atomic?", "Both sides must commit together or both abort. Otherwise the system may lose or create value."]
      ],
      exam: [
        [15,"Compare Bitcoin pseudonymity with shielded Zcash payments. Explain the cryptographic tools that prevent repeated spending while protecting privacy.", `### Visibility and privacy
Pseudonymity replaces a real name with an identifier. Anonymity concerns whether an observer can identify the actor among alternatives. Bitcoin records transfers publicly. Addresses can be linked through public activity and external information, so an address alone gives limited privacy.

Bitcoin represents value with UTXOs. A transaction references previous outputs and provides the required authorization. Validators can inspect which outputs are being spent and reject already consumed ones.

### Shielded spending
Zcash can use shielded notes. A note commitment binds hidden details and appears in a commitment tree. A spender can demonstrate membership of an eligible note without publicly identifying which note it is. A nullifier serves as a public one-time spend marker. A repeated nullifier is rejected. Fresh commitments represent the new notes. Proofs, signatures and balance checks together enforce the transaction rules.

### Proof properties
A zk-SNARK is a zero-knowledge succinct non-interactive argument of knowledge. It gives a compact proof that many nodes can check without an interactive exchange. Completeness allows honest proofs to pass. Soundness makes false claims negligibly likely to succeed. Zero knowledge protects the witness beyond the public statement.

The distinction is that nodes verify compliance without requiring full public disclosure of every private input. Transparent transfers, timing and outside information can still limit anonymity.`, "Combines privacy with the highest-weight cryptography chapter."],
        [15,"Distinguish Sybil, selfish-mining and majority attacks. Assess how Algorand and sharding change the risks.", `### Threats
A Sybil attack presents multiple identities under one controller. Unweighted identity votes can therefore misrepresent support. Membership checks in permissioned networks and resource-weighted influence in open systems limit this problem.

Selfish mining concerns incentives. Withheld blocks may increase a group's relative return and make honest work stale under some conditions. Better relay and tie policies can reduce the advantage. A majority is not required for this incentive issue.

A PoW majority can interfere with inclusion and threaten recent payment settlement. It cannot supply another owner's signature or override full-node validation. Diverse mining control matters. More confirmations alone cannot guarantee safety against sustained majority control.

### Committee selection and scaling
Algorand uses stake-weighted VRF selection for proposing and voting. Proofs reveal eligible participation. Soft votes narrow the candidate and a certification vote finalizes it under the protocol assumptions. Many cheap identities do not automatically give more stake. The design still relies on sufficiently honest stake and communication.

Sharding processes groups of transactions in parallel. Smaller groups can be easier to dominate, so designers use representative random assignment, sufficient committee sizes and reshuffling. Transfers across groups require atomic commitment. Sharding improves capacity only if coordination costs remain manageable. Neither committee selection nor partitioning alone guarantees security.`, "Connects the named security issues to the consensus mechanisms in chapters 2, 4 and 7."],
        [5,"Explain Algorand’s use of a VRF.", `Algorand privately selects proposers and committees using a verifiable random function. A participant uses a secret key and round input to obtain a pseudorandom output and proof. Eligibility is weighted by stake. The participant can reveal the proof so others verify the draw with the public key. A soft-vote stage narrows the proposals and a certification vote can finalize a block. This reduces the need for the entire network to vote while relying on an honest-stake assumption.`, "VRFs and Algorand appear in separate chapters, making this a useful connecting question."],
        [5,"Explain sharding with one benefit and two challenges.", `Sharding divides ledger processing across groups. Independent transactions run in parallel, increasing potential throughput. A smaller shard committee can be easier to dominate, so secure random assignment and adequate committee sizes matter. A cross-shard transfer also needs coordination. If campus A is debited, campus B must be credited in the same logical transfer. A protocol can reserve the inputs and apply both changes only after the required shards agree. Otherwise it aborts both.`, "Direct coverage of sharding-based consensus and its limits."]
      ]
    }
  ]
};
