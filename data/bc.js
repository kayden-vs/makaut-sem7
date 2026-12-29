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
      why: "Two college gates have the same guest list. Why would they admit different people on ticket 17?",
      lessons: [
        ["Two genuine transfers, one seat", `Riya owns ticket 17 for a college festival. She sends the gates two instructions. One says “Transfer my ticket to Kabir.” The other says “Transfer my ticket to Ana.” Each carries Riya’s **digital signature**, a piece of data the gates can check to see that the holder of her secret signing key approved that particular instruction.

Suppose both signatures check out. Who gets the seat?

If there were one ticket office, the clerk could open the register at ticket 17. Suppose Kabir’s transfer is first. The clerk crosses out Riya and writes Kabir. When the second instruction comes up, the clerk refuses it. Riya is no longer the owner. The second signature is still genuine.

That register gives us two ideas worth keeping separate. If we keep every entry, we have a **ledger**, the history of transactions. A **transaction** here is a requested change, such as transferring a ticket. If we read the accepted entries in order, we can work out the **state**, the answer to “Who owns what now?”

### Now put a copy at each gate
Each gate starts with Riya as the owner. A message can reach one gate sooner than the other. Let each gate apply the same rule, “Accept the first transfer from the current owner.”

| Gate | First message seen | Second message seen | Owner according to this gate |
| A | Give it to Kabir | Give it to Ana | Kabir |
| B | Give it to Ana | Give it to Kabir | Ana |

Both gates did their checks correctly. Even after both have received every message, they still disagree. The missing piece is **a shared order**. Which instruction should both gates process first?

In digital money, trying to pay two people with the same spendable value is called **double spending**. Ticket 17 is our first example of that problem.

> A signature can tell the clerk Riya approved a transfer. The ledger tells the clerk whether she still had anything to transfer at that point.`],
        ["Why put the register on several computers?", `The obvious fix is to let one office decide the order and tell both gates. That is a perfectly good design if everyone trusts the office and it stays available.

Now assume four colleges run the festival together. Each wants to check the register independently, and no college wants a rival to have sole power to change it. They agree to run one computer each, all keeping copies. A participating computer is a **node**. A copy of the register, or the server maintaining one, is a **replica**. If one machine stops, the others still have the records.

The colleges need a **protocol**, a set of rules the participants follow. To design one, ask three questions.

1. **Where does it run?** Across several machines. That makes it **distributed**. When the machines send updates directly to one another as equals, we call the communication **peer to peer**.
2. **Who has power?** If the colleges independently check changes and share decisions, control is **decentralized** to that extent. One company could run a hundred machines and still control them all.
3. **Who can participate in decisions?** Only approved colleges in this example. That makes the ledger **permissioned**. An open network like Bitcoin is **permissionless**. Anyone can join under the protocol’s rules.

A protocol can give different people different rights. Students might be allowed to read a published ticket status while only the colleges can approve updates.

There is a price for independent checks. Each college needs storage and must exchange messages with the others. And we still owe the two gates a rule for settling the order.`],
        ["What a chain adds to the register", `Suppose the colleges agree that Kabir’s transfer wins. Later Kabir transfers his ticket to Dev. On the day of the show a dispute arises. How could a gate check whether the earlier record it is reading matches the one everyone accepted?

Imagine keeping each day’s transfers on one page and writing a short fingerprint of that page on the next page. A computer can calculate this fingerprint from the page’s contents. The result is a **hash**. The same contents always give the same hash. Even a tiny edit normally gives a very different one.

A **block** is a batch of transactions, like a page in that register. It has a short summary called a **header**. The header records a fingerprint of the transactions and the expected hash of the previous header. A reference to earlier data that also says what its hash should be is a **hash pointer**. The first block is called the **genesis block**.

\`\`\`
Block 0         Block 1         Block 2
Issue to Riya   Riya → Kabir    Kabir → Dev
          ←     hash of 0   ←   hash of 1
\`\`\`

Time runs from left to right. The arrows point backwards because a new block refers to the one already there. “Hash of 1” means the hash of block 1’s header.

Suppose a copy of block 1 now says “Riya → Ana.” The transaction fingerprint no longer agrees with the old header. A changed header would in turn disagree with the fingerprint already recorded in block 2. Starting with a trusted block 2, the gate can detect the inconsistency.

### Why the word “trusted” matters
Two colleges could each present an internally consistent history, one ending with Kabir and one with Ana. The links alone cannot choose between them. **Consensus** is how participants agree which history to accept. **Validation** checks whether the changes obey the rules in that history.

Put these together for an exam definition. A **blockchain** is a ledger in which nodes maintain an ordered history of transactions in hash-linked blocks, check them under shared rules and use a consensus mechanism to agree on the accepted history. The links make changes detectable. They cannot establish whether a festival seat existed in the real world.`],
        ["What if one gate is lying?", `One college proposes a shortcut. “Let A tell the other gates who owns ticket 17. If A stops responding, put B in charge.”

This could handle a computer that switches off. But what if A stays online and tells B “Kabir” while telling C “Ana”? Both messages might carry A’s valid signature. The backup plan never even starts, because A keeps replying.

A **fault model** describes what can go wrong. It matters because a design that handles silence may fail when a participant gives contradictory answers.

| Fault | At the festival | What the system needs |
| Crash | A stops entirely | Another replica can take over |
| Omission or delay | A message is missing or late | A way to retry and handle waiting |
| Network partition | Two groups cannot reach each other | A rule for whether either group can safely decide |
| Byzantine fault | A behaves arbitrarily, perhaps sending incompatible claims | Checks that still work with some dishonest participants |

When we consider deliberate misconduct, we must also state what an opponent can control. For example, can it control one gate or three? Can it keep the honest gates apart indefinitely? These assumptions form part of the **adversary model**.

### The Byzantine Generals problem
Imagine generals in separate camps deciding whether to advance or retreat. If one loyal group advances alone, the plan fails. A traitor can send different orders to different camps. The loyal generals must still choose the same action. In the commander version, if the commander is loyal, the others must also carry out that commander’s order. “Always retreat” would fail that second requirement.

Back at the gates, the generals are the computers checking the register, the order is a proposed next block, and the inconsistent messages are the conflicting proposals. **Byzantine fault tolerance (BFT)** means keeping the system’s guarantees even if up to a stated number of participants behave arbitrarily. Chapter 2 works out why three matching votes among four can matter.`],
        ["From four colleges to Bitcoin", `For the festival, the four colleges know who is allowed to vote. What happens if we open the register to the whole internet? Counting one vote per computer suddenly looks risky. One person can appear under many identities.

This is the setting for Satoshi Nakamoto’s proposal for **Bitcoin**. A bank normally checks that money spent once cannot be spent again. The goal was electronic cash that people could send directly to each other without asking a trusted intermediary to settle every payment.

Bitcoin combines ideas we can now explain in order. An owner **signs** a payment. Computers pass it around a **peer-to-peer network**. Participants called **miners** collect payments into blocks. Each block points to its predecessor, so the chain records their sequence. To propose a block, a miner must supply evidence of costly computation, called **proof of work**. Other nodes can check this evidence cheaply and reject blocks that break payment rules.

If two valid histories compete, nodes prefer the one with the greatest accumulated work. Creating extra names gives no extra computing power. Rewards give miners a reason to contribute that work. As more blocks build on a payment, reversing its place becomes less likely when honest miners do most of the work and messages can reach them. We’ll trace one payment in Chapter 4.

### Why adding machines can slow things down
At the festival, suppose every gate sends one vote to every other gate. Four gates send 4 × 3 = 12 messages. Ten gates send 10 × 9 = 90. That is why an all-to-all voting step grows roughly as the square of the number of voters. Bitcoin uses a different mechanism, but its blocks also take time to spread and check.

If a gate admits 60 students per minute, that rate is its **throughput**. If Riya waits five minutes for confirmation, that delay is **latency**. A system can serve many people per minute while each person still waits.

- Packing more transfers into each block shares the cost of agreement. Bigger blocks take longer to transmit and check.
- Making blocks more frequently can reduce the first wait. If the next block arrives before news of the last one spreads, competing histories become more likely.
- Smaller voting committees send fewer messages. Splitting work between groups lets them work in parallel. Chapter 7 looks at who should join those groups and how they coordinate.

For now, return to our four known colleges. Before scaling up, can they even get ticket 17 right if one is lying?`]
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
2. Nodes check spending conditions. Miners group eligible transactions into blocks. A Merkle root is a single hash summarizing the transactions in the block. A previous-header hash ties the new block to its parent.
3. Miners supply proof of work for a candidate block. Changing its contents changes the commitment and hence the work to be checked.
4. Nodes independently reject invalid blocks and follow the valid chain with the most accumulated work. Of two conflicting spends, at most one can survive in a valid history.
5. Rewards encourage mining. Later blocks add confirmations, giving increasing confidence when honest miners do most of the work and messages can reach them.

### Limits
Replication consumes bandwidth and storage. Larger blocks give more capacity but take longer to relay. Shorter intervals can create competing tips. Traditional BFT voting also faces heavy message exchange as membership grows. Batching reduces overhead, while committees need fair selection and sharding needs coordination across groups. The design is useful when independent parties need a shared history and accept these costs.`, "Combines the 10-mark introduction with Bitcoin, a separate 10-mark chapter."],
        [5,"Describe the Byzantine Generals problem using a blockchain example.", `Separated generals must take one coordinated action although a traitor can send conflicting instructions. Loyal participants must agree and must respect a loyal commander’s instruction in the commander version.

In a ledger, a faulty proposer might send different blocks for the same height. Honest nodes should avoid finalizing conflicting blocks. A crash only removes a response, while a Byzantine participant may actively mislead others. Authentication identifies the sender. BFT protocols also require overlapping groups of votes under a stated bound on faulty members.`, "Connects the fault models in chapters 1 and 2."],
        [5,"Why do hash links make edits visible? Explain their limit.", `A hash pointer stores a reference and a fingerprint of earlier data. A block commits to a transaction summary and its parent's header hash. Editing an old transfer changes its summary and header hash, so the next block's stored reference fails to match. Following the links from a trusted tip reveals the inconsistency. An editor could recompute a private set of links. Consensus and independent validation decide whether other participants will accept a history.`, "Hash pointers link introductory theory to chapter 3."]
      ]
    },
    {
      title: "Consensus and fault tolerance",
      why: "Four computers guard the festival register. Why would waiting for two replies be dangerous, but waiting for all four leave the gate shut?",
      lessons: [
        ["What would count as agreement?", `Two validly signed requests compete for the same ticket. Riya wants to transfer it to Kabir in one and Ana in the other. Instead of allowing each gate to accept whichever arrives first, ask all four computers to choose the request that will go first in the register.

The technical name for choosing one value together is **consensus**. Here a “value” is simply a proposed answer to the same question, such as which request fills entry 42. A **correct** participant is one following the protocol.

Try three bad solutions. Each shows why we need a particular property.

| Proposed solution | Why it fails | Property we need |
| Each gate picks the first message it sees | A can decide Kabir while B decides Ana | **Agreement** means correct participants never decide differently for the same entry |
| Always pick Dev | Nobody proposed transferring this ticket to Dev | **Validity** restricts which decisions are allowed |
| Never decide | Nobody gets in | **Termination** means correct participants eventually decide under the stated conditions |

The precise validity rule depends on the protocol. One common version says that if every correct participant proposes the same value, that value must win. A ledger may also require **external validity**. A proposed block must pass checks such as valid signatures and available funds.

### Why a protocol might make people wait
Suppose the network breaks into two pairs. Each pair can still talk internally. Deciding separately risks admitting two owners. Waiting can protect **safety**, which means a forbidden result never occurs. But if everyone waits forever, **liveness**, the promise of eventual progress, has failed.

So we must say what delays the protocol expects. In a **synchronous** model, we know how long messages may take. In an **asynchronous** model, there is no fixed known deadline. Silence might mean a crashed computer or a slow reply. A common practical assumption is **partial synchrony**. Delays can be unpredictable for a while, but eventually communication becomes timely enough for the protocol to make progress.`],
        ["How to turn a decision into a shared history", `Choosing entry 42 solves one dispute. The gates will also need entries 43, 44 and so on. Could they simply send every message to everyone?

A network can deliver every message eventually and still produce the disagreement from Chapter 1. The trick is to separate **arrival** at the machine from **delivery** to the program that changes the register. A computer can hold a request until it knows which one goes first.

| Gate | Messages arrive | Handed to the register | Result |
| A | Ana, then Kabir | Kabir, then Ana | Kabir owns 17 |
| B | Kabir, then Ana | Kabir, then Ana | Kabir owns 17 |

Both registers accept the first transfer. They then reject the second because Riya is no longer the owner. Notice that delivering a request does not automatically approve it.

The service that gives correct replicas a reliable, common message sequence is called **atomic broadcast** or **total-order broadcast**. “Atomic” here allows the gates to receive their results at different times. The order must match.

- **Validity** means that if a correct node broadcasts a message, that node eventually delivers it to its own application.
- **Agreement** means if one correct replica delivers a message, the other correct replicas eventually deliver it too.
- **Integrity** rules out invented messages and duplicate deliveries.
- **Total order** means any two messages delivered at two correct replicas appear in the same relative order at both.

Starting in the same state, the gates will then reach the same result if their rules are **deterministic**. That means the same starting data and requests always give the same outcome. A rule that uses each gate’s local clock to choose the owner could undo all our work.

### How consensus and atomic broadcast relate
Imagine you already have an agreed queue. To decide one question, place the proposals in it and take the first eligible one. Conversely, if you can agree on one choice, reliably share the pending requests and use consensus repeatedly to choose the next batch. Fix the order within each batch, remove duplicates and ensure pending requests eventually get a turn.

That is the intuition behind their equivalence in standard asynchronous crash-failure models. With dishonest participants, the protocol must also check who sent what and which proposals are admissible.`],
        ["Why three out of four matters", `Let A, B, C and D be the four gate computers. At most one can behave arbitrarily. Suppose it is D, although the others do not know that. We need a group of matching votes big enough to count as evidence. Such a group is a **quorum**.

### Try two votes
A and D support Kabir. C and D support Ana. Both groups meet the two-vote rule. Their only common voter is D, the one computer that can tell each side a different story. Even two perfectly honest gates could now act on conflicting evidence.

### Try four
D can simply stay silent. Even when A, B and C agree, they cannot get the last vote. The queue stops moving.

### Try three
Compare A B D with B C D. Their overlap contains B and D. Even if D lies, B is honest. In fact, any two groups of three among four have at least two members in common. Why? There are six places in the two lists but only four available names. At least two names must occur in both.

If an honest replica follows rules that prevent incompatible votes for this decision, the two conflicting groups cannot both collect the evidence they need. The next lesson explains how the protocol protects that rule even when the leader changes.

### Turn the example into the exam formula
**Practical Byzantine Fault Tolerance (PBFT)** uses this overlap idea. Let **f** count the maximum faulty computers we plan to tolerate. In the standard minimum-size configuration, use **3f + 1** replicas.

Even if all f faulty replicas stay silent, 3f + 1 minus f leaves **2f + 1** available votes. Two groups of that size must share at least this many names.
= (2f + 1) + (2f + 1) − (3f + 1) = f + 1

At most f of the shared names can be faulty. That leaves at least one honest member. For f = 2, we need seven replicas. Two groups of five share at least 5 + 5 − 7 = 3 members.

If the question gives eight replicas instead, solve 3f + 1 ≤ 8. Subtract one, divide by three and round down. We can tolerate two Byzantine replicas. The **2f + 1** threshold above assumes exactly 3f + 1 voters. With extra voting members we must check the overlap again.

> If faulty replicas can only crash, they cannot vote both ways. A simple crash-tolerant majority scheme can use 2f + 1 replicas and f + 1 votes. This explains why a protocol for dishonest faults needs a stronger overlap.`],
        ["What the four computers actually do", `The vote count tells us how much evidence to collect. What exactly are the computers agreeing to, and why do they exchange messages more than once?

Suppose Riya’s app, the **client**, sends a signed request to transfer ticket 17 to Kabir. Computer A is the current leader, called the **primary**. The others are **backups**. The period with this leader is a **view**. The replicas can check who sent each protocol message, so one sender cannot count as several different voters.

### Trace one normal PBFT round with f = 1
1. **Pre-prepare.** A proposes “Put this transfer at entry 42 in this view.” A includes a short fingerprint of the request, called a digest. Everyone can tell exactly which request this proposal means.
2. **Prepare.** Each backup checks the proposal and tells the others which proposal it saw. This lets the group compare what A sent to different recipients. A replica with a valid pre-prepare and **two** matching prepares from distinct backups is prepared. A backup can count its own prepare.
3. **Commit.** A prepared replica now tells the others it has collected that evidence. This extra exchange establishes that enough replicas have reached the prepared stage for the decision to survive a change of leader. Once prepared and holding **three** matching commits, including its own, a replica can execute request 42 after earlier entries are complete.
4. **Reply.** Each replica reports the result. The app waits for **two** matching replies from different replicas. With only one possible liar, at least one reply must come from a correct replica that already did the full check.

Why can the app trust two replies when we just rejected two votes? A reply reports a decision already backed by the protocol. The two replies themselves never choose entry 42.

If A stops progressing, replicas can replace it through a **view change**. They carry evidence of prepared requests forward. The new primary must respect the protocol’s rules for those requests, so changing leaders cannot simply erase a settled entry.

In general the three counts are 2f matching backup prepares alongside the pre-prepare, 2f + 1 matching commits and f + 1 matching client replies. PBFT offers **finality** under its assumptions. Once a request is decided, correct replicas cannot later switch to a different request at that position. Its many messages make it better suited to a known group than to a crowd of anonymous computers.

The whole argument assumes we can check which replica sent each message and that the message has not changed. Chapter 3 explains how computers can check those claims.`]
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
      why: "A gate receives a transfer. How can it check the instruction is unchanged and that the right person approved it?",
      lessons: [
        ["Decide what you need to prove", `Gate B receives “Transfer ticket 17 to Kabir.” Imagine it can check one thing perfectly. The message matches the copy in a block. Is that enough to let Kabir in?

What if the original instruction came from a stranger? Two identical copies of an unauthorized instruction are still unauthorized. Even if Riya genuinely signed it, the gate must still check she owned the ticket at that point in the agreed history.

That is why blockchains combine several **cryptographic primitives**, basic mathematical tools that provide different kinds of evidence. Here is the order we’ll need them in.

| Problem | Evidence we want | Tool |
| A clerk receives a file | The bytes match a trusted reference | A hash |
| A ticket holder gives an instruction | The right key approved these data | A digital signature |
| The office sends private ticket details | Only the intended reader can open them | Encryption |
| The colleges draw duty officers at random | Others can check each person’s draw | A verifiable random function |
| An applicant qualifies for a student pass | The claim is true, without exposing all the supporting data | A zero-knowledge proof |

For the exam, test each tool by removing it. Without signatures, the gate loses evidence of approval. Without consensus, the two gates can still disagree about which approved instruction counts. Start with the easiest thing to check, whether two copies match.`],
        ["What a fingerprint can promise", `The office keeps a trusted fingerprint of the original ticket file. When the clerk receives a copy, the clerk computes its fingerprint again. A mismatch proves the bytes differ. A match gives strong evidence that the clerk has the expected file, provided the reference is trusted and the hash function is suitable.

We write **H(m)** for the output of applying hash function H to message m. That output is called a **digest**. The operation is fast and **deterministic**, meaning that the same input always gives the same result. The digest has a fixed size. SHA-256 gives 256 bits whether the input is a two-word message or a whole register. A bit is a single zero or one.

### How can a small fingerprint represent a huge file?
It cannot identify every possible file uniquely. There are more possible files than fixed-length fingerprints. Two different inputs with the same digest are called a **collision**. The important requirement is that finding such a pair should be computationally infeasible, meaning it would demand unrealistic resources.

Three exam terms sound similar. Distinguish them by asking what is already given.

| Property | What is fixed first? | What should be infeasible? |
| Preimage resistance | A digest | Finding any input with that digest |
| Second-preimage resistance | One particular file | Finding a different file with the same digest |
| Collision resistance | Neither file | Finding any pair of distinct inputs with equal digests |

For the clerk who already has the official ticket file, the possibility of a matching substitute is the second-preimage question. The broader collision-resistance property matters when a system relies on fingerprints to bind people to a particular record.

### Why mining needs a different property
So far we wanted a quick check that data match. For proof of work, we want evidence that someone spent effort. Imagine treating the digest as a number and accepting only a tiny range of results for a fresh, unpredictable challenge.

A **puzzle-friendly** hash makes it hard to supply data meeting that target for the fresh challenge. Given a proposed answer, others can quickly calculate the hash and check the target. Chapter 4 uses exactly this difference between expensive production and cheap checking.

> For a hash question, identify the job. Matching a trusted record is an integrity check. Meeting a fresh target provides evidence of work. Neither tells us who wrote the message.`],
        ["Check one transfer without downloading the whole block", `Suppose Kabir wants proof that his transfer is in an accepted block of a thousand transactions. If the header held a single hash of the whole file, he would need the whole file to recompute it. Could the office organize the fingerprints so he needs only a few of them?

Start with a block of four transactions. Hash each separately. Call the resulting fingerprints **A, B, C and D**, with B belonging to Kabir’s transfer. Each bottom fingerprint is a **leaf**. Place A and B side by side and hash them together to get L. Do the same for C and D to get R. Finally hash L and R together.

\`\`\`
            root = H(L ∥ R)
               /       \\
      L = H(A ∥ B)    R = H(C ∥ D)
           /  \\           /  \\
          A    B         C    D
\`\`\`

This structure is a **Merkle tree**. The symbol ∥ means put the two pieces of data together in the given order. The single top fingerprint, the **Merkle root**, goes in the header.

### What does Kabir need?
He has his own transaction, so he can calculate B. The office supplies just A and R, along with which side each belongs on.

1. Use A on the left of B to calculate L = H(A ∥ B).
2. Put R on the right of L and calculate H(L ∥ R).
3. Compare the answer with the root in a header Kabir already trusts.

R represents the whole other half of the tree. Kabir never needed C or D separately. The companion fingerprints and their positions form a **Merkle proof of inclusion**.

For eight leaves, each level halves the number of items. Follow 8 → 4 → 2 → 1. That gives three levels, so a proof needs three companion hashes. With 1,024 leaves it takes just ten. This is what **log₂(n)** means for a full balanced tree with a power-of-two leaf count n.

> Inside one block, a Merkle root connects a transfer to the header. Between blocks, a hash pointer connects a header to its predecessor. Inclusion proves where the transfer appears. We still need to check authorization.`],
        ["Why a public key can check a private decision", `Anyone can calculate the fingerprint of “Transfer ticket 17 to Kabir.” So a fingerprint alone gives no reason to think Riya approved it. What can Riya do that the gate can check but a stranger cannot do on her behalf?

A **digital signature** uses two related keys. Riya keeps a **private signing key** secret. She shares the corresponding **public verification key**. A key here is a piece of data used by a cryptographic algorithm.

1. **Generate keys.** Riya creates a signing key pair. The festival must have a trustworthy way to associate the public key with the owner of ticket 17.
2. **Sign.** Her device uses her private key and the exact transfer message to produce a signature. A digest of the message is typically part of the calculation.
3. **Verify.** The gate uses the public key, the message and the signature. Verification returns accept or reject. If a clerk changes Kabir to Ana, the old signature should fail on the edited message.

This supports **integrity** because changes are detectable and **authentication** because we can check which key approved the instruction. A valid signature can also be evidence against later denial, called **non-repudiation**, when identity and control of the private key are established.

### What if the office wants the message kept secret?
A signature can travel with a perfectly readable message. To limit who can read it, the office needs **encryption**, which turns readable data into a form that requires the right key to recover.

In **symmetric encryption**, the two sides already share a secret key. In **public-key encryption**, the office can use Kabir’s public encryption key, and Kabir can recover the message with his private decryption key. Signing and encryption use algorithms and keys designed for their respective jobs.

| Goal | First step | Check or recover |
| Show Riya approved a transfer | Riya signs with her private key | Anyone verifies with Riya’s public key |
| Keep a note private for Kabir | Office encrypts with Kabir’s public key | Kabir decrypts with his private key |

Remember whose key matters. When proving approval, look at the **sender**. When restricting readership, look at the **recipient**. And even after signature verification, the gate must check the current owner.`],
        ["Select duty officers without trusting their word", `The festival needs a small group of volunteers to check the register each hour. Asking everyone to attend every meeting creates the message problem from Chapter 1. Let’s give each registered volunteer a private lottery result and invite those who qualify.

A volunteer could sign “I won.” We would know who said it. We would still have no evidence that the draw was correct.

A **verifiable random function (VRF)** produces a result that looks random to outsiders and a proof that others can check. Here is a simplified eligibility rule.

1. Volunteers register their public keys before the round. The protocol supplies a common starting value, called a seed, and a round number.
2. Each volunteer uses their secret key and those public inputs to compute a result and proof privately.
3. Imagine the result is shown on a scale from 0 to 99. A result below 10 qualifies. A volunteer with 7 can present the proof. Someone with 34 does not qualify.
4. Everyone else uses the registered public key, round input and proof to verify the result and checks it against the cutoff.

Why can’t a volunteer just keep drawing? For a fixed key and input there is only one valid output. **Pseudorandom** means unpredictable to outsiders before disclosure even though repeating the calculation gives the same result. Several volunteers or none might qualify. A real protocol also needs rules for registration, choosing the seed, weighting eligibility and handling the outcome.

Chapter 7 returns to this idea in Algorand. The VRF can establish who qualifies to vote. Those voters still need to agree.`],
        ["Prove eligibility without handing over the full record", `Imagine a festival scholarship for students with at least 60 marks. Riya scored 78. The university signed her result. She can prove she qualifies by showing the result, but then the festival learns her exact score. Encrypting the file for the festival would still let its staff read 78.

What the staff actually need is the answer to a yes/no question. Does Riya hold a genuine university result meeting the cutoff?

A **zero-knowledge proof (ZKP)** lets Riya, the **prover**, convince the festival, the **verifier**, that a public statement is true while keeping the supporting private information, the **witness**, secret. Here the witness includes the exact mark and the signed credential. The check must connect the credential to Riya, verify the university’s certification and establish that the mark meets the cutoff. Proving “I know a number at least as large as 60” would be useless.

### Test the proof three ways
- Can an honest applicant with a valid 78 qualify? **Completeness** means a genuine proof should pass.
- Can someone with no qualifying credential make a false claim pass? **Soundness** means this should have only a negligible chance under the proof system’s assumptions.
- Can the staff tell 78 from 82 using the proof? **Zero knowledge** means the proof reveals no additional secret information beyond what the public statement implies. Learning “at least 60” is intentional.

An **interactive** proof requires exchanges between prover and verifier. A **non-interactive** proof can be sent once and checked later under the scheme’s setup assumptions. That is useful when thousands of nodes may check the same proof.

Chapter 7 uses this idea to keep payment details private. First we’ll look at ordinary Bitcoin, where the network can see exactly which payment output is being spent.`]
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
      why: "Riya pays a bookshop 6,000 sats. What exactly leaves her wallet, and when can the shop trust the payment?",
      lessons: [
        ["Why spending 6,000 uses the whole 10,000", `With ticket 17 we could ask who owns one particular ticket. Money seems harder. How do you spend part of something without leaving two copies of it?

Think about paying ₹60 with a ₹100 note. You hand over the entire note and receive ₹40 in change. The shop doesn’t edit the amount printed on your original note. Bitcoin uses a similar idea with records of earlier payments.

**Bitcoin** is a network for transferring digital value. Its currency, BTC, is a **cryptocurrency** because ownership and transfers depend on cryptographic checks and shared rules. One bitcoin divides into 100 million **satoshis**, or sats.

### Read the ledger from Riya’s point of view
Suppose an earlier payment created a record saying “10,000 sats, spendable under Riya’s key.” A record like this is an **output** of the earlier transaction. While it remains available to spend, it is an **unspent transaction output (UTXO)**. A wallet tracks these records and manages the keys needed to use them. The network keeps the ledger.

Riya now wants a book for 6,000 sats. She also allows 200 sats for the transaction fee. Her new transaction points to the earlier 10,000-sat output by its transaction identifier and position. That reference is an **input**. The spending transaction also provides the evidence required to use it.

\`\`\`
Old output used             New outputs
10,000 sats  ──────────┬──→ shop   6,000
                       └──→ Riya   3,800
\`\`\`

The whole old output is consumed. The shop’s 6,000 and Riya’s 3,800 are new records, each with its own spending condition. Where did the remaining 200 go? In an ordinary Bitcoin payment, the difference between total inputs and total outputs is the fee the miner can claim.

= Change = 10,000 − 6,000 − 200 = 3,800 sats
= Check the fee = 10,000 − (6,000 + 3,800) = 200 sats

Once this payment is accepted in the ledger, Riya can spend the new 3,800. Another payment pointing to the old 10,000 would fail the unspent check, even with a genuine signature. That is ticket 17's double-spending rule applied to money.`],
        ["Read the spending condition as a tiny program", `The earlier payment says Riya may spend the 10,000 sats. How can a computer recognize Riya? In this example it checks a key, without knowing her name.

Each output states a spending condition in **Bitcoin Script**, a small programming language. In a classic **pay-to-public-key-hash (P2PKH)** output, the earlier payer stored a fingerprint of Riya’s public key. To spend, Riya supplies her public key and a signature authorizing the required transaction data.

The node has two questions. Does this public key match the expected fingerprint? Does the signature actually verify under that key? The first check alone would be useless because anyone can know a public key.

### Read the classic locking script
Script uses a **stack**, like a pile of books. Putting a value on top is a push. Taking one off is a pop. An instruction, called an **opcode**, usually works with the top values. Start with the signature on the bottom and the public key on top.

\`\`\`
OP_DUP OP_HASH160 <expected key hash>
OP_EQUALVERIFY OP_CHECKSIG
\`\`\`

1. **OP_DUP** makes a second copy of the public key. We need it twice.
2. **OP_HASH160** replaces the top copy with its fingerprint. The original key remains underneath.
3. The script puts the expected fingerprint from the earlier output on top.
4. **OP_EQUALVERIFY** compares the two fingerprints. A mismatch fails the script. A match leaves the original key and signature ready for the last check.
5. **OP_CHECKSIG** uses that public key to verify the signature against the relevant spending transaction data.

If the script succeeds, the spending condition is satisfied. The node must still check that each input refers to an existing, unspent output and the inputs together cover the new outputs.

A different output could require two of three treasurers to sign (**multisignature**) or require a particular time or block height to be reached (**timelock**). Script has restricted control flow and no general loops, so nodes can bound the work required to run these checks.`],
        ["Follow the payment from the shop to a block", `The shop can already see Riya’s signed transaction. Why wait? Another validly signed payment might still compete for the same input. Seeing a message and settling it are different events, just as they were at the gates.

### First the news spreads
Riya’s wallet sends the payment to a few peers. Each participating full node checks the transaction’s structure, inputs, spending conditions and amounts. If local policies permit, it forwards the payment and keeps it in a waiting area called the **memory pool**, or **mempool**. Each node has its own. Some might not yet know about Riya’s purchase.

### A miner proposes a batch
A miner chooses compatible pending transactions. It adds a special first transaction called the **coinbase transaction**. This lets the miner claim the permitted newly issued coins, called the **block subsidy**, plus fees such as Riya’s 200 sats.

The miner computes the Merkle root for the batch. The block header needs six pieces of information. Group them by purpose.

| Purpose | Fields in the Bitcoin header |
| Identify the rules and time | Version and timestamp |
| Connect this block to the chain and its contents | Previous-header hash and Merkle root |
| Check the work requirement | Encoded target and nonce |

A **nonce** is a number the miner can vary in the header. For Bitcoin’s **proof of work (PoW)** the result of applying SHA-256 twice to the header, read as a number, must be no larger than a target. A smaller target leaves fewer acceptable results, so the expected work rises. A miner can vary the nonce and other permitted candidate data. A peer can check the resulting proof with a quick calculation.

Other full nodes still verify the entire block. Even a costly proof cannot make a payment valid if its input has already been spent in that history.

### The shop counts confirmations
Once the payment’s block joins the chain the shop follows, it has **one confirmation**. If three more blocks follow it, the payment has four confirmations. Count the block containing the payment as well.

On Bitcoin mainnet the target adjusts every 2,016 blocks, aiming for about ten minutes per block on average. That average does not tell the shop exactly when the next one will arrive.`],
        ["Why a second block makes the first more convincing", `Picture two miners in different places finding valid blocks almost together. Both built on the same previous block. One block contains Riya’s payment. The other does not. Some nodes hear about one first, and others hear about the other.

\`\`\`
                 X (book payment) ── Z
              /
Previous block
              \\
                 Y
\`\`\`

This temporary split is a **fork**. The newest block on each branch is its **tip**. Suppose the blocks all require equal work. When Z extends X, the upper branch has more work behind it. A node that was following Y switches to the upper branch. That change of accepted history is a **reorganization**. Y becomes **stale**, and its non-conflicting payments may be included again.

The actual rule is to choose the **valid chain with the greatest cumulative proof of work**. Counting blocks alone can give the wrong answer if the work required differs.

Had the branch without Riya’s payment won, the shop might have seen its confirmation disappear. Each additional confirmation puts more accepted work behind the payment. When honest miners control most of the work and messages spread normally, the chance of such a reversal generally falls with depth. This increasing confidence is **probabilistic finality**. Compare the fixed-group PBFT decision in Chapter 2, which is final once committed under its assumptions.

### Why miners participate
A miner whose block becomes stale misses the reward for that block. Even an honest small miner might wait a very long time between successes. **Mining pools** let miners combine work and share payouts for steadier income. If control gathers in very few pools, the network becomes more dependent on those operators.

The block subsidy halves every 210,000 blocks. Fees also reward inclusion. Limited block space creates competition for that space. Batching several payments together can share fees. Payment channels can handle repeated transfers outside the main chain and use it for settlement, at the cost of tying up funds and coordinating channel updates.

We’ve solved the problem of counting cheap identities by giving weight to costly work. Now we have an electricity and equipment bill. Could a network use a different scarce resource?`],
        ["What changes if influence comes from stake?", `Suppose a network selects a block proposer from people who have set aside some of its currency to participate. That committed value is their **stake**. A **proof-of-stake (PoS)** protocol assigns roles using stake under its own selection rules. Creating more names does not create more coins.

Consider Ethereum’s version. A **validator** is a participant responsible for checking and voting on blocks. The protocol selects a validator to propose a block. Others issue signed votes called **attestations**. At designated points in the chain called **checkpoints**, enough voting weight under the protocol’s rules can establish finality. The protocol rewards proper participation and can remove part of a validator’s stake for specific contradictory actions. This penalty is called **slashing**.

| Exam comparison | Bitcoin PoW | Ethereum-style PoS |
| Scarce resource | Computing effort | Committed coins |
| Who proposes? | A miner with a valid work proof | A selected validator |
| How does a history gain support? | More accumulated work on a valid branch | Stake-weighted votes and checkpoint rules |
| Cost to a participant | Power and equipment, possible wasted work | Locked funds and possible penalties |
| Main concern | Energy use and mining concentration | Stake concentration and complex voting rules |

PoS avoids competition to calculate acceptable hashes. Checking transactions still requires computers. In both systems a proposed block must obey the transaction rules.

There are other ways to choose the group. In **delegated proof of stake**, holders elect a smaller set of producers. In **proof of authority**, approved operators take on block production or validation. Smaller groups can communicate quickly, but the community depends more heavily on how those operators are chosen. A known group could use BFT voting like the colleges in Chapter 2.

So far Riya has bought a book. Suppose instead she borrows it and wants a deposit returned on a condition. The next chapter looks at how Ethereum can keep track of that agreement.`]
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
      why: "Riya has returned a library book. How could a program know that, and how would it prevent anyone collecting the deposit twice?",
      lessons: [
        ["Turn an agreement into a program with memory", `A library asks Riya for a deposit that she can reclaim after returning a book. At the desk, a clerk would answer two questions before releasing the money. Has the librarian recorded a return? Has this deposit already been paid back?

The second question explains why the program needs memory. Imagine a program that always says “release the deposit” when it sees a genuine return receipt. Riya could present the same receipt tomorrow. The program must also remember what it already did.

An **Ethereum smart contract** is a program with stored data at a blockchain address. Its instructions say what changes are allowed. Its **state** is what it currently remembers, even between calls. A simple deposit design might track these stages.

= Deposit held → return confirmed → deposit released

A **call** asks the contract to perform one of its named operations, called functions. The first change might require a call from the librarian. The second should be permitted only while the state is “return confirmed.” Once it says “deposit released,” the same request should fail.

### Where does the program run?
A developer writes the rules in a language such as **Solidity**. A compiler translates the source into machine instructions called **bytecode**. Deploying the contract through a transaction puts it at an address on Ethereum. A user can then sign a transaction requesting an operation. Contracts can also call other contracts during execution.

The **Ethereum Virtual Machine (EVM)** is the environment in which nodes run those instructions. Given the same prior state, transaction and block context, they must compute the same result. Otherwise they would disagree about who got the money.

The EVM has no view of the library desk. Somebody has to report a return. A person such as the librarian can make the call. Another design could use an **oracle**, a mechanism that supplies external information to a blockchain. Either way, the trustworthiness of that report matters.`],
        ["Trace the call before reading the code", `Let’s implement just one part of the agreement. Only the librarian can record that the book came back, and only once. This example records a fact and handles no money.

We need two pieces of stored information. An **address** identifies the librarian’s account. A **bool** is a variable that can store true or false. We call ours **returned**, and it starts false.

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

Read the **constructor** first. It runs once, when the contract is deployed. **msg.sender** means the immediate caller. If the librarian deploys this contract directly, the constructor remembers that account as the librarian. Marking the variables **public** gives them automatic read functions.

Now read **confirm**. The word **external** lets callers outside the contract request this operation. Each **require** is a gate. If its condition is false the call reverts, undoing the changes of that call. The first gate compares the caller with the stored librarian. The second reads “has the return **not** yet been recorded?” because ! reverses a true/false value.

| Call, in order | What happens? | Stored value afterwards |
| Riya calls confirm | The caller check fails | false |
| The librarian calls confirm | Both checks pass, so the last line runs | true |
| The librarian calls again | The second check fails | true |

A property that must keep holding through every allowed operation is called an **invariant**. Here a recorded return can never be reset. Point to the reason in the code. The only line that changes the flag assigns true.`],
        ["Why a programmable ledger needs a limit", `Checking one book takes a few instructions. What if a library function loops over every student? Every node checking the transaction has to carry out that work. What if the programmer made a mistake and the loop never ends?

**Turing completeness** is the ability to express general computation in principle, given unlimited time and memory. Ethereum supports general programming with loops and calls. For a real transaction the network must put a limit on how much work it will do.

**Gas** measures computational work. The caller supplies a gas limit. Each operation consumes some gas, and fees are paid in Ethereum’s native currency, **ether (ETH)**. If the top-level execution runs out of gas, its contract updates are undone. The work already performed is still charged.

| What to compare | Bitcoin Script | Ethereum contracts |
| Primary job | Check whether an output can be spent | Run application rules and change stored data |
| Programming | Stack operations and restricted control flow | Functions, general loops and contract calls |
| Memory across transactions | Unspent outputs carry spending conditions | Persistent storage at an address |
| Limits on work | Script and block rules | Gas and block limits |
| Example | Require two signatures | Remember a loan’s status after each call |

### Finishing and getting the right result are different
There is no general test that can decide in advance whether every arbitrary program will stop. Gas limits how long one execution can run. It cannot tell us whether a completed refund went to the right person.

State a precise requirement, such as “each deposit can be released at most once.” Test a normal return, an unauthorized call and repeated calls. Review interactions with other contracts, because a second contract might call back before the first operation finishes. **Formal verification** uses mathematical reasoning to check selected properties under stated assumptions. Even a sound proof of “at most once” would leave “paid to the correct borrower” as a separate requirement.`],
        ["What does the code actually promise?", `The librarian reports that Riya returned the book. Later somebody notices missing pages. Was Riya entitled to the entire deposit? Our program stores just true or false. No sequence of correct calculations can decide a dispute it was never given the evidence or rules to resolve.

This is the limit to automating a **legal agreement**. The parties must define who can confirm an event, what triggers payment and how disagreements will be handled. Code can carry out precise conditions. Judgment about damage, misleading reports or other disputed facts may still require an outside process. Successful execution alone does not establish legal enforceability.

### Use the same idea for festival tickets
In Chapter 1, the register tracked who owned ticket 17. On Ethereum, a contract can maintain that record. Recording a right, asset or unit of value as a digital token is **tokenization**. The network has its own native coin, ETH. The festival can issue tokens through its contract without creating a new blockchain.

Imagine losing one festival food credit. You would accept any other identical credit in its place. The units are **fungible**, or interchangeable. ERC-20 is a standard interface for contracts handling such tokens. An interface specifies operations other software can count on, such as checking a balance.

Now lose your front-row ticket. Any random ticket will no longer do. Each numbered seat needs its own identifier, making these tokens **non-fungible**. ERC-721 is one Ethereum standard for them. Recording a token on a chain is useful only if the venue actually honours the corresponding right.

A project might offer tokens in exchange for contributions to fund its development. This is an **initial coin offering (ICO)**. The project describes what the token is meant to do, sets allocation rules and distributes tokens to contributors. The token does not automatically confer company ownership. The project might fail to deliver the promised service, and software or claims may be unreliable.

Ethereum lets us write rules for a shared register. But what if several colleges want a register where only recognized institutions can approve entries and some data must remain private?`]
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
      why: "The college proposes issuing Riya’s degree, the university approves it and an employer checks it. How can they share one record without giving everyone the same powers?",
      lessons: [
        ["Who can propose a degree and who must approve it?", `Riya’s college proposes issuing degree D17 for the university to approve. An employer should be able to check the result later. The employer must never be able to award a degree. Even the college should need the university’s approval.

This is a different design problem from Bitcoin’s. We already know which institutions count. What we need is a way to identify their members, enforce different permissions and give the institutions matching records.

**Hyperledger Fabric** is a **permissioned** distributed ledger platform. The participating **organizations**, such as the college and university, set the membership and approval rules. Let’s follow one registrar through the system.

### How the network recognizes the registrar
A **certificate authority (CA)** issues the registrar a digital identity certificate linking their identity to a public key. The registrar can sign a request. But why should the university accept this certificate issuer? A **Membership Service Provider (MSP)** defines the trusted identities and roles for an organization. It lets the network check, for instance, that this registrar belongs to the college.

Take care with the two certificates in the story. The identity certificate identifies the person making a request. The degree certificate D17 is the record they want to create.

### What the registrar is allowed to do
The registrar uses a **client application** to submit the proposal. Computers called **peers** maintain ledger copies and check updates for their organizations. Business rules might require D17 to be unused and the caller to be a registrar. These rules live in a smart contract. Fabric packages one or more such contracts for deployment as **chaincode**.

The college also needs the university’s approval. An **endorsement policy** says which organizations must sign the same proposed result. A peer acting as an **endorser** runs the proposed operation as a trial and signs its result. Having a recognized identity lets the registrar ask. It does not let one registrar bypass that policy.

A separate **ordering service** places submissions in a common sequence and groups them into blocks. We’ll see why the peers must check the proposals again after ordering.`],
        ["Why keep both a log and a current record?", `Suppose the university issues D17 and then corrects Riya’s surname. When an employer asks for her current name, it would be tedious to read every transaction since the university opened. When an auditor asks why the name changed, the latest name alone cannot answer.

For each shared ledger, participating Fabric peers maintain two views.

| Question | Where to look | What happens after the correction? |
| What happened over time? | **Blockchain log** of ordered transactions with validation status | The issue and the correction both remain |
| What is the latest accepted value? | **World state**, a database of current values indexed by keys | Looking up the key D17 returns the corrected record |

Only valid transactions update the world state. A peer could rebuild that database by replaying the valid changes in ledger order. Keeping it ready saves time on everyday queries.

### Who can see the record?
The college and university may share this degree register while the college and bookshop maintain a completely different lending register. Fabric can give each group a separate **channel**. Each channel has its own ledger, members and rules.

Now suppose members of the degree channel can see whether D17 is valid, but only the college and university should see detailed marks. Creating an entirely separate register just for this field may be inconvenient. A **private data collection** can share the actual values with a permitted subset of channel members. The wider channel records a hash that can help verify matching data later.

> Choose a channel when the group needs its own ledger. Choose a private data collection when only selected values inside a shared ledger need restricted access.`],
        ["Why an approved change can still fail", `Two clerks open the same D17 record at **version 5**. A version identifies which update of the record each clerk saw. One clerk corrects the name. The other edits the grade using the old copy of the whole record. Both get the required signatures. If the grade edit simply replaced the record after the name correction, the old name could come back.

Fabric avoids this by separating a trial run from the moment a change becomes official. Learn the order **execute → order → validate** by tracing these two clerks.

### Execute and endorse
The client uses a gateway to reach the required endorsing peers. They check permissions and simulate the chaincode. The trial produces two pieces of evidence.

- The **read set** lists which records and versions the operation relied on. Both clerks read D17 at version 5.
- The **write set** describes the proposed changes. The first clerk proposes the corrected name. The second proposes the changed grade.

Endorsers sign matching results for each proposal. They have not changed the stored record. This explains how both clerks could honestly get endorsements based on version 5.

### Order
The gateway and application gather the required endorsements. The ordering service puts the name correction first and the grade correction second. It sends the ordered block to peers on the channel. Its task is sequencing. It does not run the degree rules.

### Validate and commit
Each committing peer checks the required endorsements and compares recorded read versions with the current versions, accounting for earlier valid writes in the block. This is the **multiversion concurrency control (MVCC)** check.

The first correction passes and gives D17 a new version. The second still expects version 5. The peer marks that transaction invalid. The clerk must read the corrected name and submit a fresh grade change. This time the new proposal can preserve both edits.

Peers **commit** the block, keeping the invalid transaction with its status in the history. Only valid changes update world state. The client should check the commit result before reporting success.

\`\`\`
Client via gateway
    ↓ proposal
Endorsing peers   → simulate and sign
    ↓ matching endorsements
Ordering service  → sequence into blocks
    ↓ ordered block
Channel peers     → validate and commit
    ↓
Commit status     → client
\`\`\`

If the grade correction had come first, the name correction would have been stale instead. The order changes which request needs another attempt. Every correct peer agrees on that order.`],
        ["What can the colleges change independently?", `The colleges now want to replace the database used for fast queries. Must they rewrite the rule requiring two approvals? No. The storage component answers “What is the latest value?” The approval policy answers “Whose signatures must support the proposed change?” Fabric separates these jobs.

This separation is the meaning of **modular** or **plug-and-play** in the syllabus. Organizations can configure membership through MSPs, deploy business rules as chaincode, choose endorsement policies, and select supported world-state databases such as LevelDB or CouchDB.

### Choose an ordering service by the fault it must handle
If the concern is that a computer stops responding, the colleges can use **Raft**. A leader coordinates copies of the ordered log. Progress requires a communicating majority. With three orderers, two can continue after one crash.

What if an orderer may actively send contradictory messages? Recall the two groups of votes in Chapter 2. A simple crash-tolerant majority is insufficient. Fabric v3.0 introduced a **Byzantine fault-tolerant ordering** option based on SmartBFT. In a minimum configuration, four orderers can tolerate one Byzantine orderer under the protocol’s assumptions.

These choices protect the **order** of the degree transactions. Neither choice grants permission to issue a degree. Endorsement policies and peer validation still decide whether the proposed update takes effect.

| Comparison | Bitcoin | Fabric |
| Participation | Open to anyone following the rules | Recognized organizations and identities |
| Agreement | Proof of work and chain selection | Configured ordering followed by peer validation |
| Rules | Spending scripts | Chaincode and policies |
| Visibility | Public transaction history | Channels and private collections |
| Incentive | BTC mining rewards | No native mining reward required |

Fabric’s members must govern who can join, who can change policies and which identities to trust. Those responsibilities are part of the cost of fine-grained control. The syllabus calls this “Blockchain 3.0” to introduce an enterprise use case. A public payment system faces a different privacy question. How can strangers check the rules if they are not all allowed to see the amounts?`]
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
      why: "Bitcoin lets anyone check which old output Riya spent. If we hide that link for privacy, how can anyone tell whether she spent it twice?",
      lessons: [
        ["What does a stranger learn from a public register?", `Imagine the festival publishes a list of purchases. The names are missing, but the same buyer code appears beside three entries. Anyone reading the list can connect those purchases. If a stall owner recognizes the code from Riya’s receipt, they can connect the other entries to her too.

A Bitcoin address behaves somewhat like that buyer code. It can stand in for a real name. The public ledger still shows the connections between spent outputs and new ones. This pattern of connections is the **transaction graph**. Even using a fresh address each time cannot guarantee privacy.

Four similar words answer four different questions. Pick an observer, say another student reading the register, and ask what they can tell.

| Question | Concept | Festival example |
| Is an identifier used in place of a real name? | **Pseudonymity** | The sheet shows buyer K7 |
| Is the person indistinguishable among possible buyers? | **Anonymity** | Several people could be K7 and the observer cannot tell which |
| Do two actions remain hard to link to one buyer? | **Unlinkability** | They cannot reliably tell whether the book and lunch had the same buyer |
| Does a particular detail stay hidden from the observer? | **Confidentiality** | The amount is hidden |

Suppose the buyer code stays visible and every amount is hidden. The prices are confidential but the purchases are still linkable. A strong exam answer states **what** is protected and **from whom**.

Fabric could restrict the whole ledger to a group of colleges. A public network has a harder task. How can a stranger verify a payment without reading the private entries?`],
        ["The problem of a second spend in Zcash", `Recall Riya’s 10,000-sat Bitcoin output. Everyone can see exactly which earlier output her payment used, so anyone following the ledger can check whether it was already spent. In a **shielded** payment, that public link would give away information we wanted to hide.

Zcash supports shielded transfers. To understand the idea, suppose Riya holds a private payment record called a **note**. Imagine it as a sealed voucher. A useful system must convince everyone that a real voucher exists, that Riya may use it and that the same voucher cannot be used again.

### Show membership without pointing to the note
When the note was created, the ledger recorded a **commitment**. Think of a sealed entry that hides the note’s details but binds the owner to them. Commitments are grouped in a tree. Chapter 3 showed how a Merkle root can represent a whole collection.

Riya can now use a zero-knowledge proof to establish that she knows an eligible note in the committed collection without publicly identifying which entry it is. The note and supporting details are part of the private **witness**. Proofs, authorization checks and value checks work together so a transfer must satisfy the spending rules.

### Why one more public value is needed
Merely proving “I control an eligible note in this collection” twice would not tell the public whether Riya had one note or two. Spending a note therefore reveals a **nullifier**, a one-time marker tied to that note through secret information.

Suppose the first spend publishes marker N7. Nodes record N7. If a later payment produces N7 again, they reject it. The proof system ties the marker to the note so the spender cannot simply choose a fresh one. An outside observer should be unable to match N7 to the particular commitment in the original collection.

The recipient gets encrypted information about a new note. Its commitment joins the tree. The ledger can now check a future spend of that new note in the same way.

> The commitment records that a hidden note exists. The proof establishes that spending rules hold. The nullifier makes a repeated spend recognizable.

### Decode zk-SNARK after you know its job
A **zk-SNARK** is a **zero-knowledge succinct non-interactive argument of knowledge**. Each part solves a problem for a public ledger.

- **Zero knowledge** keeps the private evidence hidden beyond what the public statement reveals.
- **Succinct** means the proof is compact and efficient to check relative to the computation it represents.
- **Non-interactive** means nodes can check a supplied proof without conducting a conversation with Riya.
- **Argument of knowledge** gives computational assurance that the prover knows evidence satisfying the required conditions.

Zcash also permits transparent activity. Even when payment details are shielded, timing, network information or outside records can affect what an observer infers.`],
        ["Three threats that a correct payment check cannot solve", `Suppose every signature and proof is correct. We can still have problems with who gets influence, whether rewards encourage cooperation and who controls the accepted history. These are three different reasons why a ledger might behave badly.

### Who is really voting?
Suppose a gate counted 100 accounts as 100 independent people. If one person controlled many of them, the count would exaggerate that person’s support. This is a **Sybil attack**. It can also distort a node’s view of the network when many apparent neighbours are under common control.

A permissioned network can verify membership. An open network can weight influence by scarce work or stake. Diversity of peer connections helps with the separate problem of receiving information from too few independent sources.

### Do rewards encourage sharing?
In Chapter 4, the miner of a stale block missed the reward. **Selfish mining** is an incentive problem in which strategic withholding of mined blocks can, under some conditions, make more honest work stale and increase a group’s share of rewards. It can matter even if the group has less than half of the computing power.

Faster distribution of blocks and fair rules for handling ties can reduce the advantage. Monitoring how much mining power a few pools control helps reveal concentration.

### Who controls most of the work?
In Bitcoin-style proof of work, a **51% attack** concerns majority control of active mining power. **Hash power** means the rate at which miners can perform the required hash calculations. A majority can threaten recent settlement, potentially reverse its own recent payments or prevent particular transfers from being included.

A majority still cannot produce an unrelated owner’s valid signature or compel an honest full node to accept an invalid block. Recall that nodes compare accumulated work only among valid branches. Diverse mining control matters here. Waiting for more confirmations helps with ordinary reversal risk but cannot guarantee safety against sustained majority control.

For a quick check, imagine one group controls 60% of the computer names but 5% of the mining power. This could raise concerns about misleading identities. It does not give that group a majority of the work.`],
        ["How Algorand chooses a smaller voting group", `Now combine two problems. Having every member contact everyone else is costly. Giving equal votes to unverified identities invites a Sybil problem. Can a network pick a small group to vote without letting extra names buy extra influence?

**Algorand** uses **pure proof of stake** and Byzantine agreement. Participants’ chances of selection depend on eligible stake. Imagine a holder with 10 eligible units out of 100. Splitting those 10 units between two names leaves the same total stake and the same expected share of voting weight. The exact result of any one draw can vary.

The private draw with public proof from Chapter 3 has a use here. Selecting participants this way is called **cryptographic sortition**.

1. **Propose.** Participants use their secret keys and round-specific data with a verifiable random function (VRF). Selected proposers can present a block and proof that they qualified. Peers can verify the draw.
2. **Soft vote.** More than one proposer might qualify. A selected committee votes to narrow the proposals to a candidate using the protocol’s priority rules.
3. **Certify.** A newly selected committee checks the candidate and votes. Sufficient certifying vote weight finalizes the block. Further agreement steps support recovery if the round stalls.

A VRF proves eligibility. The subsequent agreement protocol decides the block. A selected proposer cannot declare an invalid payment valid simply by winning the draw.

Changing committees limits dependence on permanent leaders and reduces the number of parties sending votes. Certified blocks have finality under the protocol’s honest-stake and communication assumptions. Concentrated stake and poor connectivity remain concerns.`],
        ["If committees save messages, why shard the ledger?", `A small committee can agree on a block quickly. What if all the computers responsible for checking it still have to process every single purchase at every festival stall? We reduced the number of voters without dividing up the actual workload.

**Sharding** divides data or transaction processing into groups called **shards**. Imagine one group maintaining campus A’s accounts and another maintaining campus B’s. A local purchase at A can proceed while B handles its own local purchases. This parallel work can increase throughput.

### Follow one payment across the boundary
Riya on campus A wants to send 60 credits to Kabir on campus B. Subtracting 60 on A alone would lose value. Adding 60 on B alone would create value. We require **cross-shard atomicity**, meaning both sides of the transfer take effect or neither does.

One design temporarily reserves the credits on A so they cannot be used elsewhere. The relevant shards check their parts of the transfer. A commitment protocol uses evidence of their decisions to coordinate a common outcome. If the checks succeed, both sides commit. If the transfer is aborted, the reservation is released. Research systems such as OmniLedger illustrate this approach.

### What the extra speed costs
Each shard has fewer people watching its work. A group that is a small minority in the whole network could be a majority in one poorly assigned shard. Designers use sufficiently large committees, fair random assignment and periodic reshuffling. They also need rules for admitting participants so that creating many names cannot skew the draw.

Every transfer crossing a boundary adds communication and waiting. If most purchases cross shards, the extra coordination may eat up much of the speed gain.

> Ask two questions in an exam. Who votes? Algorand illustrates stake-weighted committee selection. Who processes which transactions? Sharding divides that work. Neither choice on its own guarantees honest behaviour.

We began with two gates disagreeing over one seat. A larger ledger still owes its users the same promise. Every accepted change must fit one consistent history, even when records are private or parts of the work happen in different places.`]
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
