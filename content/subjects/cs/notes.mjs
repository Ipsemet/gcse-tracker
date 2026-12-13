/**
 * OCR J277 teaching notes.
 *
 * Resource links: `verified: true` means the URL is a site root that is known to
 * exist. Deep links are marked `verified: false` and shown with a caution badge
 * in the app — they must be opened and confirmed before being trusted. This rule
 * exists because the previous system shipped generated BBC Bitesize paths that
 * turned out to be wrong.
 */

const csnewbs = (id, title, description) => ({
  id, title, description, url: 'https://www.csnewbs.com', provider: 'CSNewbs',
  kind: 'article', verified: true, free: true,
})

export default [
  // =========================================================================
  {
    topicCode: '1.1.1',
    title: 'Architecture of the CPU',
    summary:
      'The CPU is the part of the computer that actually runs your program. This topic covers what it does (the fetch–decode–execute cycle), the components that do it, the registers Von Neumann architecture uses, and the stored program concept. It comes up on almost every Paper 1, and the 6-mark "describe how the registers are used" question is worth drilling until it is automatic.',
    estimatedMinutes: 45,
    sections: [
      {
        id: 'purpose',
        title: 'What the CPU is for',
        points: ['1.1.1a'],
        blocks: [
          { type: 'prose', text: 'The CPU (Central Processing Unit) is the processor. Its job is to fetch instructions from memory, work out what they mean, and carry them out. Everything a computer does comes down to this one loop repeating billions of times a second.' },
          { type: 'prose', text: 'That loop is called the fetch–decode–execute cycle, and it never stops while the computer is on.' },
          {
            type: 'steps',
            title: 'The fetch–decode–execute cycle',
            steps: [
              { title: 'Fetch', text: 'The address in the program counter is copied to the MAR. The instruction at that address is fetched from memory into the MDR. The program counter is then incremented so it points at the next instruction.' },
              { title: 'Decode', text: 'The control unit examines the instruction and works out what operation is required and what data it needs.' },
              { title: 'Execute', text: 'The instruction is carried out. If it involves a calculation or comparison, the ALU does the work and the result is placed in the accumulator.' },
            ],
          },
          {
            type: 'diagram',
            caption: 'One cycle, end to end. The program counter is incremented as soon as its address reaches the MAR — long before the instruction has finished executing.',
            svg: `<svg viewBox="0 0 620 190" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" role="img" aria-label="An animated diagram of one fetch-execute cycle: a pulse travels from the program counter to the MAR, out to memory, back into the MDR, on to the control unit to be decoded, then through the ALU to the accumulator">
  <style>
    .fx-box { fill:#1b2338; stroke:#384565; stroke-width:1.2; animation:fxflash 7s linear infinite; }
    .fx-dot { animation:fxrun 7s linear infinite; }
    @keyframes fxflash {
      0%, 100% { fill:#1b2338; stroke:#384565; }
      2%, 12%  { fill:#223052; stroke:#5b8cff; }
      15%      { fill:#1b2338; stroke:#384565; }
    }
    @keyframes fxrun {
      0%     { transform:translateX(0px);   opacity:1; }
      85.7%  { transform:translateX(516px); opacity:1; }
      92%    { transform:translateX(516px); opacity:0; }
      92.1%  { transform:translateX(0px);   opacity:0; }
      100%   { transform:translateX(0px);   opacity:1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .fx-box { animation:none; }
      .fx-dot { animation:none; opacity:1; }
    }
  </style>
  <defs>
    <marker id="fxa" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0 0 L7 3.5 L0 7 z" fill="#384565"/>
    </marker>
  </defs>

  <rect x="15" y="30" width="332" height="20" rx="4" fill="#5b8cff" fill-opacity="0.13" stroke="#5b8cff" stroke-opacity="0.45"/>
  <text x="181" y="44" fill="#5b8cff" font-family="system-ui" font-size="10.5" font-weight="700" letter-spacing="1.4" text-anchor="middle">FETCH</text>
  <rect x="359" y="30" width="74" height="20" rx="4" fill="#b476ff" fill-opacity="0.13" stroke="#b476ff" stroke-opacity="0.45"/>
  <text x="396" y="44" fill="#b476ff" font-family="system-ui" font-size="10.5" font-weight="700" letter-spacing="1.4" text-anchor="middle">DECODE</text>
  <rect x="445" y="30" width="160" height="20" rx="4" fill="#34d99a" fill-opacity="0.13" stroke="#34d99a" stroke-opacity="0.45"/>
  <text x="525" y="44" fill="#34d99a" font-family="system-ui" font-size="10.5" font-weight="700" letter-spacing="1.4" text-anchor="middle">EXECUTE</text>

  <rect class="fx-box" style="animation-delay:0s" x="15" y="70" width="74" height="42" rx="6"/>
  <text x="52" y="90" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">PC</text>
  <text x="52" y="104" fill="#6b7790" font-family="system-ui" font-size="9" text-anchor="middle">next address</text>
  <rect class="fx-box" style="animation-delay:1s" x="101" y="70" width="74" height="42" rx="6"/>
  <text x="138" y="90" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">MAR</text>
  <text x="138" y="104" fill="#6b7790" font-family="system-ui" font-size="9" text-anchor="middle">address out</text>
  <rect class="fx-box" style="animation-delay:2s" x="187" y="70" width="74" height="42" rx="6"/>
  <text x="224" y="90" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">Memory</text>
  <text x="224" y="104" fill="#6b7790" font-family="system-ui" font-size="9" text-anchor="middle">instruction</text>
  <rect class="fx-box" style="animation-delay:3s" x="273" y="70" width="74" height="42" rx="6"/>
  <text x="310" y="90" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">MDR</text>
  <text x="310" y="104" fill="#6b7790" font-family="system-ui" font-size="9" text-anchor="middle">instruction in</text>
  <rect class="fx-box" style="animation-delay:4s" x="359" y="70" width="74" height="42" rx="6"/>
  <text x="396" y="90" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">CU</text>
  <text x="396" y="104" fill="#6b7790" font-family="system-ui" font-size="9" text-anchor="middle">decode</text>
  <rect class="fx-box" style="animation-delay:5s" x="445" y="70" width="74" height="42" rx="6"/>
  <text x="482" y="90" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">ALU</text>
  <text x="482" y="104" fill="#6b7790" font-family="system-ui" font-size="9" text-anchor="middle">calculate</text>
  <rect class="fx-box" style="animation-delay:6s" x="531" y="70" width="74" height="42" rx="6"/>
  <text x="568" y="90" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">ACC</text>
  <text x="568" y="104" fill="#6b7790" font-family="system-ui" font-size="9" text-anchor="middle">result</text>

  <line x1="91" y1="91" x2="99" y2="91" stroke="#384565" stroke-width="1.5" marker-end="url(#fxa)"/>
  <line x1="177" y1="91" x2="185" y2="91" stroke="#384565" stroke-width="1.5" marker-end="url(#fxa)"/>
  <line x1="263" y1="91" x2="271" y2="91" stroke="#384565" stroke-width="1.5" marker-end="url(#fxa)"/>
  <line x1="349" y1="91" x2="357" y2="91" stroke="#384565" stroke-width="1.5" marker-end="url(#fxa)"/>
  <line x1="435" y1="91" x2="443" y2="91" stroke="#384565" stroke-width="1.5" marker-end="url(#fxa)"/>
  <line x1="521" y1="91" x2="529" y2="91" stroke="#384565" stroke-width="1.5" marker-end="url(#fxa)"/>

  <circle class="fx-dot" cx="52" cy="132" r="5" fill="#f0a05a"/>
  <path d="M568 152 L568 168 L52 168 L52 152" fill="none" stroke="#384565" stroke-width="1.2" stroke-dasharray="4 4" marker-end="url(#fxa)"/>
  <text x="310" y="182" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">…and the cycle starts again with the next instruction</text>
</svg>`,
          },
          {
            type: 'callout', variant: 'exam', title: 'What earns the marks',
            text: 'A three-mark "describe the cycle" question wants one clear point per stage. If the question is worth more, name the registers involved in each stage — that is where the extra marks live.',
          },
        ],
      },
      {
        id: 'components',
        title: 'The components inside the CPU',
        points: ['1.1.1b'],
        blocks: [
          {
            type: 'table',
            headers: ['Component', 'What it does'],
            rows: [
              ['ALU (Arithmetic Logic Unit)', 'Performs all arithmetic (add, subtract, multiply) and all logic operations (AND, OR, NOT, and comparisons like "is x greater than y?")'],
              ['Control unit (CU)', 'Decodes each instruction and sends control signals telling the other components what to do and when'],
              ['Cache', 'Very fast memory very close to the CPU, holding frequently used instructions and data so the CPU does not have to wait for RAM'],
              ['Registers', 'Tiny, extremely fast storage locations inside the CPU that hold the values being worked on right now'],
            ],
          },
          {
            type: 'callout', variant: 'tip', title: 'The speed hierarchy',
            text: 'Registers are fastest, then cache, then RAM, then secondary storage. Each step down is roughly an order of magnitude slower. Almost every performance question in this unit comes back to keeping data as high up that list as possible.',
          },
        ],
      },
      {
        id: 'von-neumann',
        title: 'Von Neumann architecture and its registers',
        points: ['1.1.1c'],
        blocks: [
          { type: 'prose', text: 'Von Neumann architecture is the design nearly all modern computers use. Its defining feature is that instructions and data are stored together in the same memory, and the program is held in memory rather than being hard-wired into the machine. That is why one computer can run any program.' },
          {
            type: 'diagram',
            caption: 'The four Von Neumann registers and how data moves between the CPU and memory.',
            svg: `<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" role="img" aria-label="Diagram of the CPU showing the program counter, MAR, MDR and accumulator, connected to main memory by address and data buses">
  <defs>
    <marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0 0 L8 4 L0 8 z" fill="#97a3bd"/>
    </marker>
  </defs>
  <rect x="12" y="16" width="300" height="218" rx="10" fill="none" stroke="#384565" stroke-width="1.5"/>
  <text x="24" y="38" fill="#97a3bd" font-family="system-ui" font-size="12" font-weight="600">CPU</text>

  <rect x="30" y="52" width="120" height="42" rx="7" fill="#1b2338" stroke="#5b8cff"/>
  <text x="90" y="72" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">Program counter</text>
  <text x="90" y="86" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">next instruction address</text>

  <rect x="172" y="52" width="120" height="42" rx="7" fill="#1b2338" stroke="#b476ff"/>
  <text x="232" y="72" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">Accumulator</text>
  <text x="232" y="86" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">ALU result</text>

  <rect x="30" y="118" width="120" height="42" rx="7" fill="#1b2338" stroke="#3ad0e0"/>
  <text x="90" y="138" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">MAR</text>
  <text x="90" y="152" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">address to access</text>

  <rect x="30" y="176" width="120" height="42" rx="7" fill="#1b2338" stroke="#34d99a"/>
  <text x="90" y="196" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">MDR</text>
  <text x="90" y="210" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">data / instruction</text>

  <rect x="172" y="118" width="120" height="100" rx="7" fill="#141a2c" stroke="#384565"/>
  <text x="232" y="152" fill="#e8ecf6" font-family="system-ui" font-size="12" font-weight="600" text-anchor="middle">ALU</text>
  <text x="232" y="170" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">arithmetic</text>
  <text x="232" y="184" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">and logic</text>

  <rect x="392" y="70" width="150" height="120" rx="10" fill="#0e1322" stroke="#384565" stroke-width="1.5"/>
  <text x="467" y="124" fill="#e8ecf6" font-family="system-ui" font-size="13" font-weight="600" text-anchor="middle">Main memory</text>
  <text x="467" y="142" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">instructions + data</text>

  <line x1="150" y1="139" x2="392" y2="110" stroke="#3ad0e0" stroke-width="1.5" marker-end="url(#ah)"/>
  <text x="272" y="118" fill="#3ad0e0" font-family="system-ui" font-size="10" text-anchor="middle">address bus</text>

  <line x1="392" y1="160" x2="150" y2="197" stroke="#34d99a" stroke-width="1.5" marker-end="url(#ah)"/>
  <text x="278" y="192" fill="#34d99a" font-family="system-ui" font-size="10" text-anchor="middle">data bus</text>
</svg>`,
          },
          {
            type: 'table',
            headers: ['Register', 'Holds'],
            rows: [
              ['Program counter (PC)', 'The memory address of the next instruction to be fetched'],
              ['MAR (Memory Address Register)', 'The address of the memory location currently being read from or written to'],
              ['MDR (Memory Data Register)', 'The actual data or instruction that has just been fetched, or is about to be written'],
              ['Accumulator (ACC)', 'The result of a calculation performed by the ALU'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'MAR and MDR get mixed up constantly',
            text: 'MAR holds the address — where. MDR holds the data — what. If you can remember that "A is for Address", you will not lose these marks.',
          },
        ],
      },
      {
        id: 'stored-program',
        title: 'The stored program concept',
        points: ['1.1.1c'],
        blocks: [
          { type: 'prose', text: 'This is the phrase the exam asks for by name, and it is worth learning as a sentence rather than as a vague idea. The stored program concept means that the program\u2019s instructions AND the data those instructions work on are held together in the same main memory, and are fetched from there one at a time to be executed.' },
          { type: 'prose', text: 'Before Von Neumann, a machine had to be physically rewired to make it do something different. Because the program is now just numbers in memory, the same computer can run any program \u2014 you load a different set of numbers. That is the whole reason a general-purpose computer exists.' },
          {
            type: 'callout', variant: 'exam', title: 'The two-mark version',
            text: 'Instructions and data are stored in the same memory (1). The program is held in memory and its instructions are fetched and executed one at a time, rather than the machine being hard-wired (1). Both halves are needed \u2014 answers that only say "they are stored together" usually get one of the two.',
          },
        ],
      },
      {
        id: 'instruction-or-data',
        title: 'How does the CPU know an address holds an instruction and not data?',
        points: ['1.1.1c'],
        blocks: [
          { type: 'prose', text: 'It cannot tell by looking. A value in memory is just a binary pattern \u2014 nothing about it says "I am an instruction". This is the price you pay for the stored program concept.' },
          { type: 'prose', text: 'The CPU knows because of where it is in the cycle. Whatever is fetched at the address held in the program counter during the FETCH stage is treated as an instruction. Whatever that instruction then asks the CPU to go and get is treated as data. The program counter starts at the address of the first instruction, and correct execution keeps it pointing at instructions from then on.' },
          {
            type: 'callout', variant: 'warning', title: 'What happens when it goes wrong',
            text: 'If the program counter ever ends up pointing at data, the CPU will happily try to execute that data as an instruction \u2014 and the program crashes. That is a good sentence to add if a question asks why this matters.',
          },
        ],
      },
      {
        id: 'be-the-cpu',
        title: 'Be the CPU: a worked trace',
        points: ['1.1.1a', '1.1.1c'],
        blocks: [
          { type: 'prose', text: 'Six-mark questions on this topic are always some version of "describe how the registers are used to fetch and execute this instruction". The fastest way to be able to write one is to trace a short program by hand until the pattern is automatic.' },
          {
            type: 'table',
            headers: ['Instruction', 'Meaning'],
            rows: [
              ['LDA <address>', 'Load the value stored at <address> into the accumulator'],
              ['ADD <address>', 'Add the value stored at <address> to the accumulator'],
              ['SUB <address>', 'Subtract the value stored at <address> from the accumulator'],
              ['STO <address>', 'Store the value in the accumulator at <address>'],
              ['HLT', 'Stop'],
            ],
          },
          {
            type: 'table',
            headers: ['Address', 'Contents', 'Address', 'Contents'],
            rows: [
              ['100', 'LDA 200', '200', '14'],
              ['101', 'ADD 201', '201', '9'],
              ['102', 'SUB 202', '202', '5'],
              ['103', 'STO 203', '203', '(empty)'],
              ['104', 'HLT', '', ''],
            ],
          },
          {
            type: 'worked-example',
            question: 'The program counter starts holding 100. Trace the program, giving the contents of the MAR, MDR and accumulator after each cycle, and state the value left at address 203.',
            steps: [
              'Cycle 1 \u2014 PC holds 100, so 100 is copied to the MAR and the PC is incremented to 101. The instruction at 100 (LDA 200) is fetched into the MDR. The CU decodes it. Executing it puts the value at address 200, which is 14, into the accumulator. ACC = 14.',
              'Cycle 2 \u2014 PC holds 101 \u2192 MAR = 101, PC becomes 102. MDR = ADD 201. The ALU adds the value at 201 (9) to the accumulator. ACC = 23.',
              'Cycle 3 \u2014 PC holds 102 \u2192 MAR = 102, PC becomes 103. MDR = SUB 202. The ALU subtracts the value at 202 (5). ACC = 18.',
              'Cycle 4 \u2014 PC holds 103 \u2192 MAR = 103, PC becomes 104. MDR = STO 203. The accumulator value 18 is written to address 203. The ACC is unchanged at 18.',
              'Cycle 5 \u2014 PC holds 104 \u2192 MAR = 104, PC becomes 105. MDR = HLT. The CPU stops.',
            ],
            answer: 'Address 203 holds 18. The ALU was used in cycles 2 and 3 only \u2014 LDA, STO and HLT move or halt, they do not calculate.',
          },
          {
            type: 'callout', variant: 'tip', title: 'The rhythm of every single cycle',
            text: 'PC \u2192 MAR. PC incremented. Memory \u2192 MDR. MDR \u2192 CU to decode. Execute (ALU if needed). Result \u2192 accumulator. Say those six things in order and a 6-mark question is answered.',
          },
          {
            type: 'callout', variant: 'warning', title: 'Why is the PC incremented during fetch, not at the end?',
            text: 'Because the instruction being executed may itself change the PC \u2014 a jump or a branch writes a new address into it. If the CPU incremented afterwards it would overwrite the jump and the program would go to the wrong place. Incrementing early also means the address is ready before the current instruction has finished.',
          },
        ],
      },
      {
        id: 'answer-quality',
        title: 'Turning what you know into marks',
        points: ['1.1.1a', '1.1.1b'],
        blocks: [
          { type: 'prose', text: 'Almost nobody loses marks here because they do not know what a MAR is. They lose them by writing an answer that repeats the question back, or by giving a fact without its effect.' },
          {
            type: 'table',
            headers: ['Answer that scores 0\u20131', 'Why', 'Answer that scores full'],
            rows: [
              ['"The CPU fetches the instruction so it can be used."', 'Repeats the question. Never says where the instruction comes from or how.', '"The address in the program counter is copied to the MAR, and the instruction at that address is copied from memory into the MDR. The program counter is then incremented."'],
              ['"The CPU is the brain of the computer."', 'Vague, and not what the CPU does.', '"The CPU processes instructions and data."'],
              ['"Cache is faster than RAM."', 'A fact with no effect. "Explain" wants the consequence.', '"Cache holds frequently used instructions and data, and is faster to access than RAM, so the CPU spends less time waiting and executes more instructions per second."'],
              ['"Data is stored in the CPU."', 'The CPU processes; it does not store.', '"Registers and cache hold only the values in use right now. Data is stored in RAM and secondary storage."'],
            ],
          },
          {
            type: 'callout', variant: 'exam', title: 'Read the tariff as an instruction',
            text: 'The number of marks tells you how many separate points to make. 2 marks = two clauses. 6 marks = six distinct transfers or stages. Write a sentence, count your points, and check the number matches before moving on.',
          },
        ],
      },
    ],
    keyTerms: [
      { term: 'Fetch–decode–execute cycle', definition: 'The continuous loop in which the CPU retrieves an instruction from memory, works out what it means, and carries it out.' },
      { term: 'ALU', definition: 'Arithmetic Logic Unit — carries out all arithmetic and logical operations.', examWording: 'performs arithmetic and logic operations' },
      { term: 'Control unit', definition: 'Decodes instructions and coordinates the other components of the CPU.', examWording: 'decodes instructions and sends control signals' },
      { term: 'Cache', definition: 'Very fast memory close to the CPU holding frequently used data and instructions.', examWording: 'stores frequently used instructions and data so they can be accessed more quickly than from RAM' },
      { term: 'Register', definition: 'A tiny, very fast storage location inside the CPU.' },
      { term: 'Von Neumann architecture', definition: 'A design where instructions and data are stored together in the same memory, and programs are stored rather than hard-wired.' },
      { term: 'Stored program concept', definition: 'Program instructions and the data they use are held in the same main memory and are fetched and executed one at a time, rather than the machine being hard-wired.', examWording: 'instructions and data are stored in the same memory and fetched one at a time' },
      { term: 'Program', definition: 'A list of instructions the CPU works through, held in memory.' },
      { term: 'Address', definition: 'A number identifying one location in memory — like a house number, not the thing inside the house.' },
      { term: 'Increment', definition: 'Increase by one.' },
      { term: 'Accumulator (ACC)', definition: 'The register that temporarily holds the result of a calculation or comparison carried out by the ALU.', examWording: 'temporarily stores the result of calculations' },
    ],
    examTips: [
      'For "describe the fetch–decode–execute cycle", give one distinct point per stage. Three stages, three marks.',
      'If a question mentions a specific register, your answer must use that register\'s name — a general answer about "memory" will not do.',
      'Most questions here are 1–4 marks, but the register walkthrough is regularly worth 6. That is the one to rehearse.',
      'The tariff tells you how many points to make. Two marks means two separate clauses — write them, then count them.',
      '"State the purpose of the CPU" wants "it processes instructions and data". Not "calculations", not "the brain", and not "stores data".',
      'On a 6-mark register question, walk the cycle in order and name every register as you go: PC → MAR → memory → MDR → CU → ALU → accumulator.',
    ],
    commonMistakes: [
      'Swapping MAR and MDR. MAR = address, MDR = data.',
      'Saying the cache "stores data" without saying why that matters — you need "so the CPU does not have to wait for the slower RAM".',
      'Forgetting that the program counter is incremented during the fetch stage, not at the end of the cycle.',
      'Writing "the CPU fetches the instruction" as a description of the fetch stage. That repeats the question — you must say where from (the address in the PC, copied via the MAR) and where to (the MDR).',
      'Saying cache stores "recently used" data. The mark scheme wants "frequently used".',
      'Half-answering the stored program concept. It is instructions AND data, in the SAME memory, fetched one at a time.',
      'Saying the CPU stores the computer\u2019s data. The CPU processes; RAM and secondary storage store.',
    ],
    resources: [
      { id: 'cs-r-0023', title: 'Be The CPU', description: 'Step a program through the registers one transfer at a time, drill the registers, then sit a self-marked 25-mark paper on this spec point.', url: 'https://claude.ai/code/artifact/d962a69b-f02e-4c18-8ae2-29d95c46472b', provider: 'Built for Harry', kind: 'interactive', minutes: 50, verified: true, free: true },
      { id: 'cs-r-0035', title: 'PMT: 1.1 Systems architecture — topic questions', description: 'Real past-paper questions by topic, 2020–2024. Set A. This is step 3 of the four-step method — do these, not made-up ones.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/OCR/1-Computer-systems/Set-A/1.1%20Systems%20Architecture%20QP.pdf', provider: 'Physics & Maths Tutor', kind: 'past-paper', verified: false, free: true },
      { id: 'cs-r-0036', title: 'PMT: 1.1 Systems architecture — mark scheme', description: 'The mark scheme for the questions above. Step 4: mark honestly, then redo everything short of full marks.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/OCR/1-Computer-systems/Set-A/1.1%20Systems%20Architecture%20MS.pdf', provider: 'Physics & Maths Tutor', kind: 'past-paper', verified: false, free: true },
      { id: 'cs-r-0037', title: 'PMT: 1.1 Systems architecture — summary notes', description: 'Condensed notes for the whole of 1.1, useful for a last read before an assessment.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Notes/OCR/1-Computer-systems/Summary-Notes/1.1%20Systems%20architecture.pdf', provider: 'Physics & Maths Tutor', kind: 'revision-guide', verified: false, free: true },
      { id: 'cs-r-0038', title: 'PMT: 1.1 Systems architecture — flashcards', description: 'Self-testing flashcards covering the whole of 1.1.', url: 'https://www.physicsandmathstutor.com/computer-science-revision/gcse-ocr/computer-systems/systems-architecture-flashcards', provider: 'Physics & Maths Tutor', kind: 'quizlet', verified: false, free: true },
      csnewbs('cs-r-0001', 'CSNewbs: CPU and architecture', 'Clear J277-aligned notes on the CPU, the FDE cycle and Von Neumann registers.'),
      { id: 'cs-r-0002', title: "Craig'n'Dave: OCR J277 videos", description: 'Short spec-point-by-spec-point videos. The 1.1 playlist covers this whole topic.', url: 'https://student.craigndave.org', provider: "Craig'n'Dave", kind: 'video', verified: true, free: true },
      { id: 'cs-r-0003', title: 'Isaac Computer Science', description: 'Free GCSE and A-level CS resource with self-marking questions on systems architecture.', url: 'https://isaaccomputerscience.org', provider: 'Isaac Computer Science', kind: 'practice', verified: true, free: true },
      { id: 'cs-r-0004', title: 'OCR J277 specification', description: 'The specification itself. Section 1.1 is two pages — worth reading directly.', url: 'https://www.ocr.org.uk/qualifications/gcse/computer-science-j277-from-2020/', provider: 'OCR', kind: 'reference', verified: true, free: true },
    ],
  },

  // =========================================================================
  {
    topicCode: '1.2.4',
    title: 'Data storage',
    summary:
      'Everything inside a computer is binary. This topic is how numbers, characters, images and sound all get turned into 1s and 0s — and how to do the conversions and calculations in the exam. It is the most calculation-heavy topic on Paper 1, which makes it one of the most reliable places to pick up marks.',
    estimatedMinutes: 45,
    sections: [
      {
        id: 'number-bases',
        title: 'Denary, binary and hexadecimal',
        points: ['1.2.4a'],
        blocks: [
          { type: 'prose', text: 'Denary (base 10) is what you count in normally. Binary (base 2) is what the computer uses, because a circuit is either on or off. Hexadecimal (base 16) is a shorthand people use to write binary without going cross-eyed.' },
          {
            type: 'table',
            headers: ['Denary', 'Binary', 'Hex'],
            rows: [
              ['0', '0000', '0'], ['1', '0001', '1'], ['2', '0010', '2'], ['3', '0011', '3'],
              ['4', '0100', '4'], ['5', '0101', '5'], ['6', '0110', '6'], ['7', '0111', '7'],
              ['8', '1000', '8'], ['9', '1001', '9'], ['10', '1010', 'A'], ['11', '1011', 'B'],
              ['12', '1100', 'C'], ['13', '1101', 'D'], ['14', '1110', 'E'], ['15', '1111', 'F'],
            ],
          },
          {
            type: 'callout', variant: 'tip', title: 'Learn this table',
            text: 'Sixteen rows. Every binary, hex and nibble question on the paper comes straight out of it. Ten minutes memorising this is worth more marks per minute than anything else in the unit.',
          },
          {
            type: 'worked-example',
            question: 'Convert the binary number 10110110 to denary.',
            steps: [
              'Write the place values above the bits: 128 64 32 16 8 4 2 1',
              'Line up the binary underneath: 1 0 1 1 0 1 1 0',
              'Add the place values wherever there is a 1: 128 + 32 + 16 + 4 + 2',
            ],
            answer: '182',
          },
          {
            type: 'worked-example',
            question: 'Convert the denary number 217 to 8-bit binary.',
            steps: [
              'Start from the largest place value. Does 128 fit into 217? Yes → 1, leaving 89.',
              'Does 64 fit into 89? Yes → 1, leaving 25.',
              'Does 32 fit into 25? No → 0.',
              'Does 16 fit into 25? Yes → 1, leaving 9.',
              'Does 8 fit into 9? Yes → 1, leaving 1.',
              '4? No → 0. 2? No → 0. 1? Yes → 1, leaving 0.',
            ],
            answer: '11011001',
          },
          {
            type: 'worked-example',
            question: 'Convert the hexadecimal number B7 to binary.',
            steps: [
              'Take each hex digit separately.',
              'B = 11 in denary = 1011 in binary.',
              '7 = 0111 in binary.',
              'Join the two nibbles together.',
            ],
            answer: '10110111',
          },
          {
            type: 'callout', variant: 'exam', title: 'Why hex?',
            text: 'The mark scheme wants: it is shorter than binary, so easier for people to read, write and remember, and less prone to error — and it converts easily because one hex digit is exactly four bits. Two of those points normally gets you two marks.',
          },
        ],
      },
      {
        id: 'more-conversions',
        title: 'Ranges, hex conversions and the most significant bit',
        points: ['1.2.4a'],
        blocks: [
          {
            type: 'table',
            headers: ['Base', 'Smallest 8-bit value', 'Largest 8-bit value'],
            rows: [
              ['Denary', '0', '255'],
              ['Binary', '00000000', '11111111'],
              ['Hexadecimal', '00', 'FF'],
            ],
          },
          { type: 'prose', text: 'The OCR spec names these three ranges, so expect to be asked for them. 8 bits give 2⁸ = 256 different values, which is 0 to 255 because counting starts at zero.' },
          {
            type: 'list',
            items: [
              'Most significant bit (MSB) — the leftmost bit. It has the biggest place value (128 in an 8-bit number), so changing it changes the number the most.',
              'Least significant bit (LSB) — the rightmost bit. It is worth 1, so changing it changes the number the least. If the LSB is 1 the number is odd.',
            ],
          },
          {
            type: 'worked-example',
            question: 'Convert the hexadecimal number B7 to denary.',
            steps: [
              'The left digit is worth 16s, the right digit is worth 1s.',
              'B = 11, so 11 × 16 = 176.',
              '7 × 1 = 7.',
              '176 + 7 = 183.',
            ],
            answer: '183',
          },
          {
            type: 'worked-example',
            question: 'Convert the denary number 217 to a 2-digit hexadecimal number.',
            steps: [
              'Divide by 16: 217 ÷ 16 = 13 remainder 9.',
              '13 is D in hex. The remainder is 9.',
              'Left digit first, then the remainder.',
              'Check: D9 = 1101 1001 = 128 + 64 + 16 + 8 + 1 = 217 ✓',
            ],
            answer: 'D9',
          },
          {
            type: 'worked-example',
            question: 'Convert the binary number 01101110 to hexadecimal.',
            steps: [
              'Split into nibbles from the right: 0110 and 1110.',
              '0110 = 6.',
              '1110 = 14 = E.',
              'Join them.',
            ],
            answer: '6E',
          },
          {
            type: 'callout', variant: 'exam', title: 'Fewer than 8 bits',
            text: 'The spec says you must cope with binary numbers of 1 to 8 bits. 11010 is the same number as 00011010 — pad the LEFT with zeros to make it 8 bits. Padding on the right changes the value, because every bit slides up a place.',
          },
        ],
      },
      {
        id: 'arithmetic',
        title: 'Binary addition, overflow and shifts',
        points: ['1.2.4b', '1.2.4c'],
        blocks: [
          { type: 'prose', text: 'Binary addition works exactly like column addition, with only four rules to remember.' },
          {
            type: 'list', ordered: false,
            items: ['0 + 0 = 0', '0 + 1 = 1', '1 + 1 = 0, carry 1', '1 + 1 + 1 = 1, carry 1'],
          },
          {
            type: 'worked-example',
            question: 'Add the 8-bit binary numbers 01101100 and 00110101.',
            steps: [
              'Work right to left, column by column, carrying where needed.',
              '0+1=1; 0+0=0; 1+1=0 carry 1; 1+0+carry=0 carry 1; 0+1+carry=0 carry 1; 1+1+carry=1 carry 1; 1+0+carry=0 carry 1; 0+0+carry=1',
              'Check in denary: 108 + 53 = 161, and 10100001 = 128+32+1 = 161. ✓',
            ],
            answer: '10100001',
          },
          {
            type: 'callout', variant: 'warning', title: 'Overflow',
            text: 'If the answer needs a 9th bit but you only have 8, the carry out of the most significant bit is lost and the stored answer is wrong. That is an overflow error. Always say "the result requires more bits than are available" — that is the phrase the mark scheme is looking for.',
          },
          {
            type: 'table',
            headers: ['Shift', 'Effect', 'Example (8-bit)'],
            rows: [
              ['Left by 1', 'Multiplies by 2', '00001100 (12) → 00011000 (24)'],
              ['Left by 3', 'Multiplies by 8', '00000101 (5) → 00101000 (40)'],
              ['Right by 1', 'Divides by 2', '00011000 (24) → 00001100 (12)'],
              ['Right by 2', 'Divides by 4 — may lose precision', '00001001 (9) → 00000010 (2, not 2.25)'],
            ],
          },
          {
            type: 'worked-example',
            question: 'Add 11001000 and 01100100. State what has gone wrong.',
            steps: [
              'In denary this is 200 + 100 = 300.',
              'Adding column by column gives a carry out of the leftmost column, so the answer needs 9 bits.',
              'Only 8 bits are available, so the 9th bit is lost and 00101100 is stored.',
              '00101100 = 44. The correct answer, 300, does not fit in 8 bits (maximum 255).',
            ],
            answer: 'Overflow. The result requires more bits than are available, so the stored answer is 00101100 (44), which is wrong.',
          },
          {
            type: 'worked-example',
            question: 'Shift 00110101 (53) left by 2 places, then shift 10010110 left by 1 place.',
            steps: [
              'Left by 2: every bit moves two places left and zeros fill in on the right. 00110101 becomes 11010100.',
              '11010100 = 212, which is 53 × 4 ✓',
              'Second one: 10010110 left by 1 gives 00101100. The leading 1 fell off the end.',
              'So the answer is NOT 150 × 2 = 300. A bit has been lost, and the number is wrong.',
            ],
            answer: '11010100, and then 00101100 (the leading 1 is lost)',
          },
          {
            type: 'worked-example',
            question: 'Shift 00110101 (53) right by 2 places.',
            steps: [
              'Every bit moves two places right, with zeros filling in on the left.',
              '00110101 becomes 00001101.',
              '00001101 = 13. A true division gives 53 ÷ 4 = 13.25, so the .25 has been lost.',
            ],
            answer: '00001101 (13)',
          },
          {
            type: 'callout', variant: 'exam', title: 'The precision point',
            text: 'A right shift question worth 2 marks almost always wants the second mark for noticing that bits shifted off the end are lost, so the answer can be less accurate than a true division.',
          },
        ],
      },
      {
        id: 'characters',
        title: 'Characters',
        points: ['1.2.4d', '1.2.4e'],
        blocks: [
          { type: 'prose', text: 'A character set is an agreed list of characters, each with a unique binary code. Without a shared standard, text sent from one computer would be gibberish on another.' },
          {
            type: 'table',
            headers: ['', 'ASCII', 'Unicode'],
            rows: [
              ['Bits per character', '7 (8 in extended ASCII)', '8, 16 or 32 depending on the encoding'],
              ['Characters available', '128 (256 extended)', 'Over 140,000'],
              ['Covers', 'English letters, digits, punctuation, control codes', 'Every writing system in the world, plus emoji'],
              ['File size', 'Smaller', 'Larger for the same English text'],
            ],
          },
          {
            type: 'callout', variant: 'tip', title: 'The rule that gets asked',
            text: 'n bits can represent 2ⁿ different characters. So 7 bits gives 128, and 8 bits gives 256. Expect to be asked this directly.',
          },
          { type: 'prose', text: 'One useful fact: in ASCII the letters are in order, so if "A" is 65 then "B" is 66. The lower-case letters start at 97, which is exactly 32 more than the upper-case ones.' },
          {
            type: 'callout', variant: 'exam', title: 'In the exam, ASCII is 8 bits',
            text: 'The spec says binary representation of ASCII in the exam will use 8 bits. So if a question asks for the size of an ASCII text file, use 8 bits per character. You do not need to memorise any character codes.',
          },
          {
            type: 'worked-example',
            question: 'The character code for "D" is 01000100. Give the character code for "G".',
            steps: [
              'Character sets are in order, so G is 3 letters after D (D, E, F, G).',
              '01000100 is 68 in denary. 68 + 3 = 71.',
              '71 = 64 + 4 + 2 + 1 = 01000111.',
            ],
            answer: '01000111',
          },
          {
            type: 'callout', variant: 'exam', title: 'Differences between character sets',
            text: 'Compare ASCII and Unicode on the same three points every time: how many bits per character, how many characters that allows, and what it does to file size. Unicode needs more bits per character so it can represent far more characters (every language and emoji), but a text file takes up more space.',
          },
        ],
      },
      {
        id: 'images-sound',
        title: 'Images and sound',
        points: ['1.2.4f', '1.2.4g', '1.2.4h', '1.2.4i'],
        blocks: [
          { type: 'prose', text: 'A bitmap image is a grid of pixels. Each pixel\'s colour is stored as a binary number, and the number of bits used per pixel is the colour depth.' },
          {
            type: 'list',
            items: [
              'Resolution — the number of pixels, e.g. 1920 × 1080. More pixels means more detail and a larger file.',
              'Colour depth — bits per pixel. 1 bit gives 2 colours; 8 bits gives 256; 24 bits gives over 16 million.',
              'Metadata — the extra information stored with the image (width, height, colour depth, file type) needed to reconstruct it.',
            ],
          },
          {
            type: 'callout', variant: 'exam', title: 'Image file size',
            text: 'File size in bits = width × height × colour depth. Then ÷ 8 for bytes, ÷ 1000 for kB, ÷ 1000 again for MB. Write down every division — the method marks are there even if the arithmetic slips.',
          },
          {
            type: 'table',
            headers: ['Colour depth', 'Colours possible', 'Why'],
            rows: [
              ['1 bit', '2', '2¹ — black and white'],
              ['2 bits', '4', '2²'],
              ['4 bits', '16', '2⁴'],
              ['8 bits', '256', '2⁸'],
              ['24 bits', '16,777,216', '2²⁴ — "true colour"'],
            ],
          },
          {
            type: 'table',
            headers: ['Change', 'Effect on quality', 'Effect on file size'],
            rows: [
              ['Increase colour depth', 'More colours, smoother shading, more realistic', 'Larger'],
              ['Decrease colour depth', 'Fewer colours, banding, looks flat', 'Smaller'],
              ['Increase resolution', 'More pixels, sharper, more detail', 'Larger'],
              ['Decrease resolution', 'Fewer pixels, blocky and pixelated', 'Smaller'],
            ],
          },
          {
            type: 'callout', variant: 'exam', title: 'Metadata',
            text: 'Metadata is data about the image, stored in the file with it: the height, the width, the colour depth and so on. Without it the computer would have a long string of bits and no idea how to lay them out as a picture.',
          },
          {
            type: 'worked-example',
            question: 'An image is 1024 × 768 with a colour depth of 24 bits. Calculate the file size in MB.',
            steps: [
              '1024 × 768 = 786,432 pixels',
              '786,432 × 24 = 18,874,368 bits',
              '18,874,368 ÷ 8 = 2,359,296 bytes',
              '2,359,296 ÷ 1,000,000 = 2.36 MB',
            ],
            answer: '2.36 MB (to 2 d.p.)',
          },
          { type: 'prose', text: 'Sound is analogue — a continuous wave. To store it digitally the computer samples it: measuring the amplitude at regular intervals and storing each measurement as a binary number.' },
          {
            type: 'list',
            items: [
              'Sample rate — how many samples per second, measured in Hz. Higher rate means a closer match to the original wave.',
              'Bit depth — bits per sample. Higher bit depth means each measurement is more precise.',
              'Duration — how long the recording lasts.',
            ],
          },
          {
            type: 'worked-example',
            question: 'A 2 minute stereo recording is sampled at 48,000 Hz with a bit depth of 24. Calculate the file size in MB.',
            steps: [
              'Duration in seconds: 2 × 60 = 120',
              '48,000 × 120 × 24 = 138,240,000 bits (per channel)',
              'Stereo means two channels: × 2 = 276,480,000 bits',
              '÷ 8 = 34,560,000 bytes',
              '÷ 1,000,000 = 34.56 MB',
            ],
            answer: '34.56 MB',
          },
          {
            type: 'callout', variant: 'warning', title: 'Watch the units in the question',
            text: 'Minutes must be converted to seconds. OCR’s formula is sample rate × duration × bit depth, with no channels in it, so only double the answer if a question says stereo. And check whether the question says 1 kB = 1000 bytes or 1024 — the spec says either is acceptable, so show which you used.',
          },
          {
            type: 'table',
            headers: ['Change', 'Effect on quality', 'Effect on file size'],
            rows: [
              ['Higher sample rate', 'Closer match to the original wave, more accurate', 'Larger'],
              ['Lower sample rate', 'Less accurate, sounds rougher', 'Smaller'],
              ['Higher bit depth', 'Each sample measured more precisely', 'Larger'],
              ['Longer duration', 'Quality unchanged', 'Larger'],
            ],
          },
          {
            type: 'callout', variant: 'tip', title: 'Why digital sound is stored in binary',
            text: 'Analogue sound is a smooth, continuous wave. A computer can only store binary, so it takes measurements of the wave at regular intervals (samples) and stores each measurement as a binary number. Sample rate is measured in hertz (Hz), the number of samples per second.',
          },
        ],
      },
    ],
    keyTerms: [
      { term: 'Binary', definition: 'A base-2 number system using only 0 and 1, matching the two states a circuit can be in.' },
      { term: 'Hexadecimal', definition: 'A base-16 number system using 0–9 then A–F, used as a shorthand for binary.' },
      { term: 'Overflow', definition: 'When the result of a calculation needs more bits than are available, so the answer stored is incorrect.', examWording: 'the result requires more bits than are available, so the carry from the most significant bit is lost' },
      { term: 'Most significant bit (MSB)', definition: 'The leftmost bit of a binary number, which has the largest place value.' },
      { term: 'Least significant bit (LSB)', definition: 'The rightmost bit of a binary number, which has the smallest place value (1).' },
      { term: 'Pixel', definition: 'One tiny square of an image. Each pixel has a specific colour, stored as a binary code.' },
      { term: 'Binary shift', definition: 'Moving all the bits left or right, which multiplies or divides the number by a power of 2.' },
      { term: 'Character set', definition: 'An agreed list of characters, each with a unique binary code.', examWording: 'a defined list of characters recognised by the computer hardware and software' },
      { term: 'Colour depth', definition: 'The number of bits used to store the colour of each pixel.' },
      { term: 'Resolution', definition: 'The number of pixels in an image, usually given as width × height.' },
      { term: 'Metadata', definition: 'Data about the file, stored alongside it, needed to interpret the file correctly.' },
      { term: 'Sample rate', definition: 'The number of samples taken per second when recording sound, measured in hertz.' },
      { term: 'Bit depth', definition: 'The number of bits used to store each sound sample.' },
    ],
    examTips: [
      'Write the place values 128 64 32 16 8 4 2 1 at the top of the page before you start any binary question. It costs five seconds and prevents most errors.',
      'Always check a binary conversion by converting back the other way. It takes ten seconds and catches almost every slip.',
      'On file size calculations, show every division on its own line. Method marks survive an arithmetic error; a bare wrong answer earns nothing.',
      'For hex to binary, go via nibbles, never via denary. It is faster and there is less to get wrong.',
    ],
    commonMistakes: [
      'Getting the place values backwards. The 128 is on the left.',
      'Forgetting to divide bits by 8 to get bytes.',
      'Forgetting that a stereo sound file is twice the size of a mono one.',
      'Saying overflow is "when the number is too big" without saying it needs more bits than are available.',
      'Giving a right-shift answer as a decimal. Binary shifts discard the lost bits — 9 right-shifted by 2 is 2, not 2.25.',
    ],
    resources: [
      csnewbs('cs-r-0010', 'CSNewbs: Data representation', 'Binary, hex, characters, images and sound with worked examples throughout.'),
      { id: 'cs-r-0011', title: "Craig'n'Dave: 1.2 Memory and storage", description: 'Video walkthroughs of every conversion and calculation in this topic.', url: 'https://student.craigndave.org', provider: "Craig'n'Dave", kind: 'video', verified: true, free: true },
      { id: 'cs-r-0012', title: '101 Computing: binary challenges', description: 'Interactive conversion drills and binary games. Good for building speed.', url: 'https://www.101computing.net', provider: '101 Computing', kind: 'interactive', verified: true, free: true },
      { id: 'cs-r-0013', title: 'Isaac Computer Science', description: 'Self-marking questions on number bases and data representation.', url: 'https://isaaccomputerscience.org', provider: 'Isaac Computer Science', kind: 'practice', verified: true, free: true },
    ],
  },

  // =========================================================================
  {
    topicCode: '2.4.1',
    title: 'Boolean logic',
    summary:
      'Three gates — AND, OR, NOT — and the truth tables that describe them. This is a small topic with predictable questions, which makes it one of the cheapest sets of marks on Paper 2. Get it fully secure and it stays secure.',
    estimatedMinutes: 25,
    sections: [
      {
        id: 'gates',
        title: 'The three gates',
        points: ['2.4.1a'],
        blocks: [
          { type: 'prose', text: 'A logic gate takes one or more binary inputs and produces a single binary output. J277 requires three of them.' },
          {
            type: 'diagram',
            caption: 'The three logic gates required for J277, with their standard symbols.',
            svg: `<svg viewBox="0 0 540 150" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" role="img" aria-label="Symbols for the AND, OR and NOT logic gates">
  <g stroke="#5b8cff" stroke-width="2" fill="none">
    <path d="M40 45 L40 105 L70 105 A30 30 0 0 0 70 45 Z"/>
    <line x1="14" y1="60" x2="40" y2="60"/><line x1="14" y1="90" x2="40" y2="90"/>
    <line x1="100" y1="75" x2="126" y2="75"/>
  </g>
  <text x="70" y="132" fill="#e8ecf6" font-family="system-ui" font-size="13" font-weight="600" text-anchor="middle">AND</text>
  <text x="70" y="26" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">1 only if both inputs are 1</text>

  <g stroke="#34d99a" stroke-width="2" fill="none">
    <path d="M208 45 Q232 75 208 105 Q262 105 292 75 Q262 45 208 45 Z"/>
    <line x1="182" y1="60" x2="214" y2="60"/><line x1="182" y1="90" x2="214" y2="90"/>
    <line x1="292" y1="75" x2="318" y2="75"/>
  </g>
  <text x="250" y="132" fill="#e8ecf6" font-family="system-ui" font-size="13" font-weight="600" text-anchor="middle">OR</text>
  <text x="250" y="26" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">1 if at least one input is 1</text>

  <g stroke="#b476ff" stroke-width="2" fill="none">
    <path d="M400 45 L400 105 L452 75 Z"/>
    <circle cx="458" cy="75" r="6"/>
    <line x1="374" y1="75" x2="400" y2="75"/>
    <line x1="464" y1="75" x2="490" y2="75"/>
  </g>
  <text x="432" y="132" fill="#e8ecf6" font-family="system-ui" font-size="13" font-weight="600" text-anchor="middle">NOT</text>
  <text x="432" y="26" fill="#6b7790" font-family="system-ui" font-size="10" text-anchor="middle">inverts the input</text>
</svg>`,
          },
          {
            type: 'table',
            headers: ['Gate', 'Output is 1 when…', 'Symbols'],
            rows: [
              ['AND', 'Both inputs are 1', 'A ∧ B, or A.B'],
              ['OR', 'At least one input is 1', 'A ∨ B, or A + B'],
              ['NOT', 'The input is 0 (it inverts)', '¬A, or A with an overbar'],
            ],
          },
          {
            type: 'callout', variant: 'tip', title: 'Remembering which is which',
            text: 'AND is strict — everything must be true. OR is generous — one is enough. The AND gate symbol has a flat back like a capital D; the OR gate is curved.',
          },
        ],
      },
      {
        id: 'truth-tables',
        title: 'Truth tables',
        points: ['2.4.1b', '2.4.1d'],
        blocks: [
          { type: 'prose', text: 'A truth table lists every possible combination of inputs and the output for each. With n inputs there are 2ⁿ rows — 2 inputs gives 4 rows, 3 inputs gives 8, 4 inputs gives 16.' },
          {
            type: 'table',
            headers: ['A', 'B', 'A AND B', 'A OR B', 'NOT A'],
            rows: [
              ['0', '0', '0', '0', '1'],
              ['0', '1', '0', '1', '1'],
              ['1', '0', '0', '1', '0'],
              ['1', '1', '1', '1', '0'],
            ],
          },
          {
            type: 'callout', variant: 'exam', title: 'Never miss a row',
            text: 'List the input combinations by counting up in binary: 00, 01, 10, 11. For three inputs: 000, 001, 010, 011, 100, 101, 110, 111. Do it that way every time and you will never duplicate or skip a row.',
          },
          {
            type: 'worked-example',
            question: 'Complete a truth table for the expression NOT (A AND B).',
            steps: [
              'Set up columns: A, B, A AND B, then NOT (A AND B).',
              'Fill A and B by counting in binary: 00, 01, 10, 11.',
              'Work out A AND B for each row: 0, 0, 0, 1.',
              'Invert each of those for the final column: 1, 1, 1, 0.',
            ],
            answer: 'Output column: 1, 1, 1, 0 — it is 0 only when both inputs are 1.',
          },
          {
            type: 'callout', variant: 'tip', title: 'Add a working column',
            text: 'For any expression with brackets, add a column for the bracketed part first, then use it to work out the final column. It is faster, and if you slip you still pick up the working mark.',
          },
        ],
      },
      {
        id: 'combining',
        title: 'Combining operators',
        points: ['2.4.1c'],
        blocks: [
          { type: 'prose', text: 'Exam questions usually give you a real-world scenario and ask for the Boolean expression. The trick is to translate the English literally, one clause at a time, and use brackets to keep the grouping right.' },
          {
            type: 'worked-example',
            question: 'A greenhouse fan (F) turns on if the temperature is high (T) AND either the window is closed (W) OR the door is closed (D). Write the expression.',
            steps: [
              'Find the outermost operator — here it is the AND joining "temperature is high" to the rest.',
              'Work out the bracketed part: window closed OR door closed → W ∨ D.',
              'Join it: T AND (W ∨ D).',
            ],
            answer: 'F = T ∧ (W ∨ D)',
          },
          {
            type: 'callout', variant: 'warning', title: 'Brackets are worth marks',
            text: 'T ∧ W ∨ D is not the same expression as T ∧ (W ∨ D), and it will not be given the mark. If the English has an "either … or" inside a bigger condition, that part goes in brackets.',
          },
          {
            type: 'code', language: 'text', caption: 'The same logic written as a condition in code.',
            code: 'if temperature > 25 and (window_closed or door_closed):\n    fan = True\nelse:\n    fan = False',
          },
        ],
      },
    ],
    keyTerms: [
      { term: 'Logic gate', definition: 'An electronic component that takes binary inputs and produces a binary output according to a fixed rule.' },
      { term: 'AND', definition: 'Output is 1 only when all inputs are 1.', examWording: 'output is true only if both inputs are true' },
      { term: 'OR', definition: 'Output is 1 when at least one input is 1.', examWording: 'output is true if either input is true' },
      { term: 'NOT', definition: 'Output is the inverse of the input.', examWording: 'inverts the input' },
      { term: 'Truth table', definition: 'A table listing every possible combination of inputs and the resulting output.' },
      { term: 'Boolean expression', definition: 'A statement combining inputs with AND, OR and NOT that evaluates to true or false.' },
    ],
    examTips: [
      'Count up in binary when filling the input columns. It guarantees you get every combination exactly once.',
      'Add an intermediate column for anything in brackets — it is faster and it earns working marks.',
      'When translating English into an expression, deal with the bracketed "either … or" part first, then join it on.',
      'This topic reliably appears on Paper 2 for 3–5 marks. It is small enough to master completely.',
    ],
    commonMistakes: [
      'Forgetting that a 3-input truth table needs 8 rows, not 6.',
      'Omitting brackets, which changes the meaning of the expression.',
      'Mixing up the AND and OR gate symbols. AND has the flat back.',
      'Reading "either A or B" as exclusive. In J277, OR means at least one — including both.',
    ],
    resources: [
      csnewbs('cs-r-0020', 'CSNewbs: Boolean logic', 'Gates, truth tables and combined expressions with practice questions.'),
      { id: 'cs-r-0021', title: "Craig'n'Dave: 2.4 Boolean logic", description: 'Short videos covering each gate and how to build truth tables.', url: 'https://student.craigndave.org', provider: "Craig'n'Dave", kind: 'video', verified: true, free: true },
      { id: 'cs-r-0022', title: '101 Computing: logic gate simulator', description: 'Build circuits from gates and watch the outputs change. Good for checking your own truth tables.', url: 'https://www.101computing.net', provider: '101 Computing', kind: 'interactive', verified: true, free: true },
    ],
  },
  // =========================================================================
  {
    topicCode: '2.1.1',
    title: 'Computational thinking',
    summary:
      'Three principles that sound obvious and are not: abstraction, decomposition and algorithmic thinking. The exam does not want the definitions on their own — it wants them applied to a problem you have never seen. This topic also covers structure diagrams, which are drawn, not written, and lose marks for very predictable reasons.',
    estimatedMinutes: 40,
    sections: [
      {
        id: 'abstraction',
        title: 'Abstraction',
        points: ['2.1.1a'],
        blocks: [
          { type: 'prose', text: 'Abstraction means removing or hiding detail that is not needed, so that only what matters is left. The word doing the work in that sentence is NEEDED — and what counts as unnecessary depends entirely on the purpose.' },
          {
            type: 'diagram',
            caption: 'The same three stations, drawn twice. Neither map is wrong; they are abstractions for different purposes.',
            svg: `<svg viewBox="0 0 580 250" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" role="img" aria-label="The same three stations drawn twice: on the left a geographic map with real distances and curved track, on the right a schematic Tube map with straight lines and even spacing">
  <rect x="8" y="26" width="264" height="196" rx="10" fill="#141a2c" stroke="#384565"/>
  <text x="20" y="18" fill="#97a3bd" font-family="system-ui" font-size="11" font-weight="600">THE REAL NETWORK</text>
  <path d="M40 190 C 70 150, 60 110, 105 96 S 175 70, 232 58" fill="none" stroke="#5b8cff" stroke-width="2.5"/>
  <path d="M26 168 L 62 150 L 88 172 L 130 140 L 176 158 L 214 130" fill="none" stroke="#384565" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="40" cy="190" r="6" fill="#141a2c" stroke="#e8ecf6" stroke-width="2"/>
  <circle cx="105" cy="96" r="6" fill="#141a2c" stroke="#e8ecf6" stroke-width="2"/>
  <circle cx="232" cy="58" r="6" fill="#141a2c" stroke="#e8ecf6" stroke-width="2"/>
  <text x="52" y="207" fill="#e8ecf6" font-family="system-ui" font-size="10">Oval</text>
  <text x="116" y="94" fill="#e8ecf6" font-family="system-ui" font-size="10">Bank</text>
  <text x="196" y="50" fill="#e8ecf6" font-family="system-ui" font-size="10">Angel</text>
  <text x="20" y="240" fill="#6b7790" font-family="system-ui" font-size="10">real distances, real directions, streets</text>

  <rect x="308" y="26" width="264" height="196" rx="10" fill="#141a2c" stroke="#384565"/>
  <text x="320" y="18" fill="#97a3bd" font-family="system-ui" font-size="11" font-weight="600">THE TUBE MAP</text>
  <line x1="348" y1="180" x2="440" y2="180" stroke="#5b8cff" stroke-width="5" stroke-linecap="round"/>
  <line x1="440" y1="180" x2="516" y2="104" stroke="#5b8cff" stroke-width="5" stroke-linecap="round"/>
  <circle cx="348" cy="180" r="6" fill="#141a2c" stroke="#e8ecf6" stroke-width="2"/>
  <circle cx="440" cy="180" r="6" fill="#141a2c" stroke="#e8ecf6" stroke-width="2"/>
  <circle cx="516" cy="104" r="6" fill="#141a2c" stroke="#e8ecf6" stroke-width="2"/>
  <text x="330" y="200" fill="#e8ecf6" font-family="system-ui" font-size="10">Oval</text>
  <text x="424" y="200" fill="#e8ecf6" font-family="system-ui" font-size="10">Bank</text>
  <text x="498" y="96" fill="#e8ecf6" font-family="system-ui" font-size="10">Angel</text>
  <text x="320" y="240" fill="#34d99a" font-family="system-ui" font-size="10">kept: order of stops, interchanges, lines</text>
  <text x="320" y="60" fill="#6b7790" font-family="system-ui" font-size="10">removed: distance, direction, streets</text>
  <text x="320" y="76" fill="#b476ff" font-family="system-ui" font-size="10">for: which train, and where to change</text>
</svg>`,
          },
          { type: 'prose', text: 'The Tube map throws away real distances, real directions and every street above ground. For "which train do I take and where do I change?" none of that matters, and removing it makes the map far easier to read. For "how far is it to walk?" the same map is useless. Same territory, different purpose, different abstraction.' },
          {
            type: 'callout', variant: 'warning', title: 'Abstraction is not "simplifying"',
            text: 'It is not summarising and it is not making something easier. It is removing detail that is not needed FOR A PURPOSE. If you cannot name the purpose you cannot judge the abstraction — so in an exam answer, always say what it is for.',
          },
          {
            type: 'table',
            headers: ['The abstraction', 'Kept', 'Removed', 'What it is for'],
            rows: [
              ['A weather forecast icon', 'Roughly what the sky will do', 'Temperature, wind, exact timing, probability', 'Deciding at a glance whether to take a coat'],
              ['A 4–4–2 formation diagram', 'Where each player starts and who covers whom', 'The pitch, the ball, everything that happens after kick-off', 'Explaining a team\u2019s shape'],
              ['A school timetable', 'Which room and which subject, by period', 'What is taught, who else is in the class, the walk between rooms', 'Getting to the right room at the right time'],
            ],
          },
        ],
      },
      {
        id: 'decomposition',
        title: 'Decomposition',
        points: ['2.1.1b'],
        blocks: [
          { type: 'prose', text: 'Decomposition means breaking a large problem into smaller sub-problems, each of which can be solved on its own. You keep going until each piece is small enough to solve easily.' },
          {
            type: 'list',
            items: [
              'Each small problem is easier to understand and solve than the whole thing.',
              'Different people can work on different sub-problems at the same time.',
              'Each part can be tested on its own, so a bug is far easier to locate.',
              'A sub-problem solved once can often be reused in another program.',
            ],
          },
          {
            type: 'callout', variant: 'exam', title: 'Two marks means two benefits',
            text: '"Give two benefits of decomposing a problem" is a standard 2-mark question. Pick two from the list above and make them separate points — "it is easier" said twice is one mark.',
          },
        ],
      },
      {
        id: 'algorithmic-thinking',
        title: 'Algorithmic thinking',
        points: ['2.1.1c'],
        blocks: [
          { type: 'prose', text: 'Algorithmic thinking means working out the exact steps, in the right order, that solve a problem — and that would solve it again with different inputs.' },
          { type: 'prose', text: 'The test of an algorithm is that someone, or something, could follow it without making a single judgement call of their own. "Play a good move" is not an algorithm. "If the centre square is empty, take it; otherwise take a free corner" is.' },
          {
            type: 'callout', variant: 'tip', title: 'How to tell the three apart in a question',
            text: 'Abstraction — what did they leave out, and why? Decomposition — what did they break it into? Algorithmic thinking — what are the steps, in order? If a question asks about all three, answer it in that order and give each its own paragraph.',
          },
        ],
      },
      {
        id: 'structure-diagrams',
        title: 'Structure diagrams',
        points: ['2.1.2b'],
        blocks: [
          { type: 'prose', text: 'A structure diagram shows a decomposition as a picture: the whole problem in a box at the top, its sub-problems in boxes underneath, and their sub-problems underneath those.' },
          {
            type: 'diagram',
            caption: 'A vending machine decomposed to three levels. "Give change" is broken down further because it is the hardest of the four.',
            svg: `<svg viewBox="0 0 620 240" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" role="img" aria-label="A three-level structure diagram for a vending machine: the whole problem at the top, four sub-problems below it, and three sub-sub-problems beneath one of those">
  <rect x="228" y="12" width="164" height="36" rx="5" fill="#1b2338" stroke="#5b8cff" stroke-width="1.5"/>
  <text x="310" y="35" fill="#e8ecf6" font-family="system-ui" font-size="12.5" font-weight="600" text-anchor="middle">VENDING MACHINE</text>

  <line x1="310" y1="48" x2="310" y2="66" stroke="#384565" stroke-width="1.5"/>
  <line x1="78" y1="66" x2="542" y2="66" stroke="#384565" stroke-width="1.5"/>
  <line x1="78" y1="66" x2="78" y2="84" stroke="#384565" stroke-width="1.5"/>
  <line x1="233" y1="66" x2="233" y2="84" stroke="#384565" stroke-width="1.5"/>
  <line x1="388" y1="66" x2="388" y2="84" stroke="#384565" stroke-width="1.5"/>
  <line x1="542" y1="66" x2="542" y2="84" stroke="#384565" stroke-width="1.5"/>

  <rect x="14" y="84" width="128" height="34" rx="5" fill="#1b2338" stroke="#384565"/>
  <text x="78" y="105" fill="#e8ecf6" font-family="system-ui" font-size="11" text-anchor="middle">Take payment</text>
  <rect x="169" y="84" width="128" height="34" rx="5" fill="#1b2338" stroke="#384565"/>
  <text x="233" y="105" fill="#e8ecf6" font-family="system-ui" font-size="11" text-anchor="middle">Choose product</text>
  <rect x="324" y="84" width="128" height="34" rx="5" fill="#1b2338" stroke="#384565"/>
  <text x="388" y="105" fill="#e8ecf6" font-family="system-ui" font-size="11" text-anchor="middle">Dispense product</text>
  <rect x="478" y="84" width="128" height="34" rx="5" fill="#1b2338" stroke="#34d99a"/>
  <text x="542" y="105" fill="#e8ecf6" font-family="system-ui" font-size="11" text-anchor="middle">Give change</text>

  <line x1="542" y1="118" x2="542" y2="136" stroke="#384565" stroke-width="1.5"/>
  <line x1="420" y1="136" x2="606" y2="136" stroke="#384565" stroke-width="1.5"/>
  <line x1="420" y1="136" x2="420" y2="154" stroke="#384565" stroke-width="1.5"/>
  <line x1="513" y1="136" x2="513" y2="154" stroke="#384565" stroke-width="1.5"/>
  <line x1="606" y1="136" x2="606" y2="154" stroke="#384565" stroke-width="1.5"/>

  <rect x="368" y="154" width="104" height="32" rx="5" fill="#141a2c" stroke="#384565"/>
  <text x="420" y="169" fill="#97a3bd" font-family="system-ui" font-size="10" text-anchor="middle">Work out the</text>
  <text x="420" y="180" fill="#97a3bd" font-family="system-ui" font-size="10" text-anchor="middle">amount owed</text>
  <rect x="461" y="154" width="104" height="32" rx="5" fill="#141a2c" stroke="#384565"/>
  <text x="513" y="169" fill="#97a3bd" font-family="system-ui" font-size="10" text-anchor="middle">Select the</text>
  <text x="513" y="180" fill="#97a3bd" font-family="system-ui" font-size="10" text-anchor="middle">coins to return</text>
  <rect x="554" y="154" width="104" height="32" rx="5" fill="#141a2c" stroke="#384565"/>
  <text x="606" y="169" fill="#97a3bd" font-family="system-ui" font-size="10" text-anchor="middle">Handle "cannot</text>
  <text x="606" y="180" fill="#97a3bd" font-family="system-ui" font-size="10" text-anchor="middle">make change"</text>

  <text x="14" y="216" fill="#6b7790" font-family="system-ui" font-size="10.5">Every box does exactly one job. Every box is joined to the box it came from.</text>
  <text x="14" y="231" fill="#f0a05a" font-family="system-ui" font-size="10.5">No arrows: a structure diagram shows structure, not the order things happen in.</text>
</svg>`,
          },
          {
            type: 'steps',
            title: 'The three rules that earn or lose the marks',
            steps: [
              { title: 'One job per box', text: 'If a box needs the word "and" to describe it, it is really two boxes.' },
              { title: 'Every box joined to its parent', text: 'A box floating on its own shows no structure, so it earns nothing.' },
              { title: 'No arrows', text: 'A structure diagram shows structure, not order. Arrows showing what happens first belong on a flowchart. This is the mistake examiners see most.' },
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'Structure diagram or flowchart?',
            text: 'Structure diagram: what the problem is made of, drawn as a tree, no arrows. Flowchart: the order steps happen in, drawn with arrows and standard symbols. Reading the question wrong here costs the whole answer.',
          },
        ],
      },
      {
        id: 'applying-it',
        title: 'Applying all three to an unseen problem',
        points: ['2.1.1a', '2.1.1b', '2.1.1c'],
        blocks: [
          { type: 'prose', text: 'The six-mark version of this question always gives you an unfamiliar program and asks how the three principles would be used to build it. It is marked on the application, not on the definitions — so name the principle in one clause and spend the rest of the sentence on this specific problem.' },
          {
            type: 'worked-example',
            question: 'A student is writing a program to play a simple card game against the computer. Explain how they would use abstraction, decomposition and algorithmic thinking when developing it. [6 marks]',
            steps: [
              'Abstraction — the program does not need the pictures on the cards, their thickness, or the sound they make. Each card can be reduced to a suit and a value, because that is all the rules use.',
              'Abstraction, second mark — say the purpose. The detail kept is exactly what is needed to decide who wins a hand; everything else is removed because it plays no part in that.',
              'Decomposition — the problem breaks into shuffling the deck, dealing hands, taking the player\u2019s turn, deciding the computer\u2019s move, comparing the cards, and keeping score.',
              'Decomposition, second mark — each of those can be written and tested on its own, and "compare two cards" is reused every single hand.',
              'Algorithmic thinking — the computer\u2019s turn has to be an exact rule, not a judgement: for example, play the highest card of the suit led, and if you have none, play your lowest card.',
              'Algorithmic thinking, second mark — the steps must be in a fixed order (deal, then play, then compare, then score) and must work for any hand the shuffle produces.',
            ],
            answer: 'Six marks, six points: two on each principle, each one applied to the card game rather than defined in the abstract.',
          },
          {
            type: 'callout', variant: 'exam', title: 'The trap in every question of this type',
            text: 'Defining all three correctly and saying nothing about the problem in front of you scores about half. The examiner is checking whether you can use the ideas, not whether you memorised them.',
          },
        ],
      },
    ],
    keyTerms: [
      { term: 'Abstraction', definition: 'Removing or hiding detail that is not needed for a particular purpose, so only what matters remains.', examWording: 'removing unnecessary detail so that only what is needed for the purpose remains' },
      { term: 'Decomposition', definition: 'Breaking a large problem into smaller sub-problems that can each be solved on their own.', examWording: 'breaking a problem down into smaller sub-problems' },
      { term: 'Algorithmic thinking', definition: 'Working out the precise, ordered steps that solve a problem, and would solve it again with different inputs.' },
      { term: 'Algorithm', definition: 'A set of precise, ordered steps that solves a problem or performs a task.' },
      { term: 'Structure diagram', definition: 'A diagram showing a problem at the top with its sub-problems branching below it. No arrows.' },
      { term: 'Sub-problem', definition: 'One part of a decomposed problem, small enough to be solved and tested on its own.' },
    ],
    examTips: [
      'Always name the purpose when you write about abstraction. Without it, "removing unnecessary detail" is only half an answer, because nothing is unnecessary in the abstract.',
      'On a 6-mark "explain how all three would be used" question, give two points per principle and apply every one of them to the problem in the question.',
      '"Give two benefits" needs two genuinely different benefits, not the same one reworded.',
      'If you are asked to complete a structure diagram, count the empty boxes — that is exactly how many sub-problems they want.',
    ],
    commonMistakes: [
      'Defining abstraction as "making something simpler" or "summarising it". It is removing detail that is not needed for a stated purpose.',
      'Putting arrows on a structure diagram. Structure diagrams show structure; arrows show order and belong on a flowchart.',
      'Writing boxes that do two jobs. If the label contains "and", split it.',
      'Answering an "apply it to this problem" question with textbook definitions and no reference to the problem.',
      'Mixing up decomposition and abstraction. Decomposition breaks a problem UP; abstraction strips detail OUT.',
    ],
    resources: [
      { id: 'cs-r-0039', title: 'Decompose It', description: 'Fill in the abstraction gallery, build a structure diagram that checks its own rules, write the knowledge organiser from memory, then sit a self-marked 21-mark paper.', url: 'https://claude.ai/code/artifact/de5fdb34-33d4-4f68-9ac8-eb622c778c84', provider: 'Built for Harry', kind: 'interactive', minutes: 45, verified: true, free: true },
      { id: 'cs-r-0024', title: 'PMT: 2.1 Algorithms — topic questions', description: 'Real past-paper questions by topic, 2020–2024. Set A. This is step 3 of the four-step method.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/OCR/2-Computational-thinking-algorithms-and-programming/Set-A/2.1%20Algorithms%20QP.pdf', provider: 'Physics & Maths Tutor', kind: 'past-paper', verified: false, free: true },
      { id: 'cs-r-0025', title: 'PMT: 2.1 Algorithms — mark scheme', description: 'The mark scheme for the questions above. Mark your own answers honestly, then redo anything short of full marks.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/OCR/2-Computational-thinking-algorithms-and-programming/Set-A/2.1%20Algorithms%20MS.pdf', provider: 'Physics & Maths Tutor', kind: 'past-paper', verified: false, free: true },
      { id: 'cs-r-0026', title: 'PMT: 2.1 Algorithms — summary notes', description: 'Condensed notes for the whole of 2.1, useful for a last read before an assessment.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Notes/OCR/2-Computational-thinking-algorithms-and-programming/Summary-Notes/2.1%20Algorithms.pdf', provider: 'Physics & Maths Tutor', kind: 'revision-guide', verified: false, free: true },
      { id: 'cs-r-0027', title: 'PMT: 2.1 Algorithms — flashcards', description: 'Self-testing flashcards covering the whole of 2.1.', url: 'https://www.physicsandmathstutor.com/computer-science-revision/gcse-ocr/computational-thinking-algorithms-and-programming/algorithms-flashcards', provider: 'Physics & Maths Tutor', kind: 'quizlet', verified: false, free: true },
      { id: 'cs-r-0028', title: "Craig'n'Dave: 2.1 Algorithms", description: 'A short video for each spec point in 2.1, including computational thinking and structure diagrams.', url: 'https://student.craigndave.org', provider: "Craig'n'Dave", kind: 'video', verified: true, free: true },
      { id: 'cs-r-0029', title: 'Isaac Computer Science', description: 'Self-marking questions on computational thinking that tell you instantly whether you are right.', url: 'https://isaaccomputerscience.org', provider: 'Isaac Computer Science', kind: 'practice', verified: true, free: true },
    ],
  },
  // =========================================================================
  {
    topicCode: '2.2.1',
    title: 'Programming fundamentals',
    summary:
      'The first Python lessons, and the written-exam questions that come out of them. Paper 2 asks about this on paper, away from a computer — so you have to be able to state what a line of code outputs, spot an error in code somebody else wrote, and explain the difference between the two kinds of error, without being able to press Run.',
    estimatedMinutes: 35,
    sections: [
      {
        id: 'editor-and-shell',
        title: 'The editor and the shell',
        points: ['2.2.1a'],
        blocks: [
          {
            type: 'table',
            headers: ['Part of the screen', 'What it is for'],
            rows: [
              ['Editor', 'Where you TYPE your program. Nothing here runs until you press Run. This is what gets saved.'],
              ['Shell / console', 'Where your program TALKS to you. Output appears here — and so do error messages.'],
              ['Run (or F5)', 'Runs the saved file from the first line to the last.'],
              ['The red text', 'An error message. Read the LAST line first: it names the problem. Then look at the line number.'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'The save rule, all year',
            text: 'Save the file BEFORE you type anything, and again before every run. Use surname_python1.py. Code typed straight into the shell is gone the moment you close it — and you cannot hand in what you cannot find.',
          },
          {
            type: 'callout', variant: 'exam', title: 'Why this is an exam question, not just a lesson',
            text: '"Explain one reason a programmer saves code in a file rather than typing it into the shell" is worth 2 marks. The answer: the file is saved permanently so it can be run, edited and tested again later, whereas anything typed into the shell is lost when it closes.',
          },
        ],
      },
      {
        id: 'output-and-comments',
        title: 'Output, quotation marks and comments',
        points: ['2.2.1a'],
        blocks: [
          { type: 'prose', text: 'Anything inside quotation marks is printed exactly as written. Anything outside them, Python tries to work out. That single distinction is worth several marks a year.' },
          {
            type: 'code', language: 'python', caption: 'The four cases you must be able to tell apart on paper',
            code: 'print(7 + 3)        # 10        — a calculation, so it is calculated\nprint("7 + 3")      # 7 + 3     — text, so it is printed as text\nprint("7" + "3")    # 73        — two pieces of text joined together\nprint("=" * 20)     # ==========…  — the string repeated 20 times',
          },
          { type: 'prose', text: 'The last one is worth knowing for its own sake: "=" * 20 is better than typing twenty equals signs because the width is in one place. Change the 20 and every banner in the program changes with it, and you cannot miscount.' },
          {
            type: 'code', language: 'python', caption: 'Comments explain WHY, for the humans who read the code later',
            code: '# Python 1 — written by Harry\n# Prints the menu header\nprint("Hello, Year 10")',
          },
          {
            type: 'callout', variant: 'tip', title: 'What a comment is actually for',
            text: 'Python ignores comments completely, so they change nothing about how the program runs. They exist to make the program easier for a human to understand and maintain later — which is the wording the mark scheme wants.',
          },
        ],
      },
      {
        id: 'errors',
        title: 'The two kinds of error',
        points: ['2.3.2c'],
        blocks: [
          {
            type: 'table',
            headers: ['Type', 'What it means', 'Who finds it'],
            rows: [
              ['Syntax error', 'The code breaks the grammatical rules of the language, so it cannot be translated or run at all. A missing bracket or quotation mark.', 'Python tells you, with a line number'],
              ['Logic error', 'The code runs perfectly but produces the wrong output.', 'Nobody tells you — only testing finds these'],
            ],
          },
          {
            type: 'table',
            headers: ['Broken code', 'What Python says', 'What is actually wrong'],
            rows: [
              ['print("Good morning"', "SyntaxError: '(' was never closed", 'The closing bracket is missing'],
              ['print(Hello there)', "NameError: name 'Hello' is not defined", 'The text has no quotation marks, so Python looks for a variable called Hello'],
              ['Print("Hello")', "NameError: name 'Print' is not defined", 'Capital P — Python is case sensitive and the function is print'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'Both appear as written questions',
            text: 'Paper 2 asks you to define these and to spot them in a code extract on paper. The tell: if the program will not run at all, it is a syntax error. If it runs and gives the wrong answer, it is a logic error.',
          },
        ],
      },
      {
        id: 'variables',
        title: 'Variables, assignment and input',
        points: ['2.2.1a'],
        blocks: [
          { type: 'prose', text: 'A variable is a named location in memory whose value can change while the program runs. Assignment puts a value into it, and the equals sign means "becomes", not "is equal to".' },
          {
            type: 'code', language: 'python',
            code: 'name = "Harry"          # assignment: name becomes "Harry"\nage = 15\nage = age + 1           # reads as: age becomes the old age plus one\nprint(f"{name} is {age}")',
          },
          {
            type: 'callout', variant: 'exam', title: 'Constants',
            text: 'A constant is a named value that cannot change while the program runs — VAT rates, the number of players, a maximum. Using one means the value appears once and is named, so it cannot be mistyped in one place out of twenty.',
          },
        ],
      },
      {
        id: 'arithmetic-operators',
        title: 'Arithmetic operators',
        points: ['2.2.1e'],
        blocks: [
          { type: 'prose', text: 'OCR writes the operators one way in the exam and Python writes three of them differently. Learn both columns.' },
          {
            type: 'table',
            headers: ['Operator', 'OCR exam', 'Python', 'Example', 'Result'],
            rows: [
              ['Addition', '+', '+', '7 + 2', '9'],
              ['Subtraction', '-', '-', '7 - 2', '5'],
              ['Multiplication', '*', '*', '7 * 2', '14'],
              ['Division', '/', '/', '7 / 2', '3.5'],
              ['Modulo (remainder)', 'MOD', '%', '7 MOD 2', '1'],
              ['Quotient (whole-number division)', 'DIV', '//', '7 DIV 2', '3'],
              ['Exponentiation (to the power of)', '^', '**', '2 ^ 3', '8'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'Python trap',
            text: 'In Python ^ does NOT mean "to the power of". It is a different operation entirely. Python uses ** for powers. In the written paper, use the OCR version (^), and in code you type, use **.',
          },
          {
            type: 'worked-example',
            question: 'State the value of 17 MOD 5 and 17 DIV 5.',
            steps: [
              '5 goes into 17 three times (3 × 5 = 15). That is the DIV answer: 3.',
              '17 - 15 leaves 2. That is the MOD answer: 2.',
              'Together they rebuild the number: 3 × 5 + 2 = 17 ✓',
            ],
            answer: '17 MOD 5 = 2, and 17 DIV 5 = 3',
          },
          {
            type: 'callout', variant: 'tip', title: 'What MOD is for',
            text: 'Checking whether a number is even: n MOD 2 gives 0 for even and 1 for odd. Checking whether one number divides exactly into another: the MOD is 0. Turning a number of minutes into hours and minutes: minutes DIV 60 gives the hours, minutes MOD 60 gives what is left over.',
          },
          {
            type: 'callout', variant: 'exam', title: 'Brackets and order',
            text: 'Operators follow the usual maths order: brackets, powers, then multiplication/division/MOD/DIV, then addition/subtraction. So 2 + 3 * 4 is 14, not 20.',
          },
        ],
      },
      {
        id: 'comparison-boolean',
        title: 'Comparison and Boolean operators',
        points: ['2.2.1f', '2.2.1g'],
        blocks: [
          {
            type: 'table',
            headers: ['Symbol', 'Meaning', 'Example', 'Result'],
            rows: [
              ['==', 'Equal to', '5 == 5', 'True'],
              ['!=', 'Not equal to', '5 != 5', 'False'],
              ['<', 'Less than', '3 < 5', 'True'],
              ['<=', 'Less than or equal to', '5 <= 5', 'True'],
              ['>', 'Greater than', '3 > 5', 'False'],
              ['>=', 'Greater than or equal to', '3 >= 5', 'False'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'One equals sign or two?',
            text: '= is assignment: it puts a value into a variable. == is a comparison: it asks "are these equal?" and gives back True or False. Writing if x = 5 is a syntax error.',
          },
          { type: 'prose', text: 'Comparisons give a Boolean answer (True or False). Boolean operators combine those answers.' },
          {
            type: 'table',
            headers: ['Operator', 'Gives True when', 'Example', 'Result'],
            rows: [
              ['AND', 'BOTH conditions are True', 'age >= 13 AND age < 18 (age = 15)', 'True'],
              ['OR', 'AT LEAST ONE condition is True', 'day == "Sat" OR day == "Sun" (day = "Mon")', 'False'],
              ['NOT', 'The condition is False (it flips it)', 'NOT (5 > 3)', 'False'],
            ],
          },
          {
            type: 'callout', variant: 'exam', title: 'Range checks',
            text: 'To test a number is between 1 and 100 you need AND: x >= 1 AND x <= 100. To test it is OUTSIDE the range you need OR: x < 1 OR x > 100. Mixing these up is the most common error in condition questions.',
          },
        ],
      },
      {
        id: 'constructs',
        title: 'Sequence, selection and iteration',
        points: ['2.2.1b', '2.2.1c', '2.2.1d'],
        blocks: [
          { type: 'prose', text: 'Every program you will ever write is built from just three constructs. Exam questions ask you to name them, recognise them in code, and trace them.' },
          {
            type: 'table',
            headers: ['Construct', 'What it does', 'Looks like'],
            rows: [
              ['Sequence', 'Instructions run one after another, in order, top to bottom', 'Every ordinary program'],
              ['Selection', 'The program chooses which path to take, based on a condition', 'if / elif / else, switch-case'],
              ['Iteration', 'A block of code is repeated', 'for, while, do-until'],
            ],
          },
          {
            type: 'code', language: 'python', caption: 'Selection: only one branch runs',
            code: 'score = 62\nif score >= 70:\n    grade = "A"\nelif score >= 55:\n    grade = "B"\nelse:\n    grade = "C"\nprint(grade)       # B',
          },
          { type: 'prose', text: 'Trace it: 62 >= 70 is False, so skip. 62 >= 55 is True, so grade becomes "B", and the else is skipped. The conditions are checked in order, and the first True one wins.' },
          {
            type: 'table',
            headers: ['Type of loop', 'Keyword', 'Repeats', 'Use when'],
            rows: [
              ['Count-controlled', 'for', 'A set number of times', 'You know how many repeats in advance'],
              ['Condition-controlled', 'while', 'While a condition is True (checked BEFORE each pass, so it may never run)', 'You do not know how many repeats, e.g. until a valid input is entered'],
              ['Condition-controlled', 'do ... until', 'Until a condition becomes True (checked AFTER each pass, so it always runs at least once)', 'The code must run once before the test makes sense'],
            ],
          },
          {
            type: 'code', language: 'python', caption: 'Count-controlled: range(1, 6) is 1, 2, 3, 4, 5. The end number is NOT included',
            code: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)       # 1 + 2 + 3 + 4 = 10',
          },
          {
            type: 'code', language: 'python', caption: 'Condition-controlled: keeps asking until the answer is valid',
            code: 'password = input("Password: ")\nwhile password != "secret":\n    password = input("Wrong. Try again: ")\nprint("Welcome")',
          },
          {
            type: 'callout', variant: 'warning', title: 'The re-prompt goes inside the loop',
            text: 'If the input line is outside the while loop, an invalid entry is never replaced, and the loop runs forever. That is a logic error (an infinite loop), not a syntax error.',
          },
          {
            type: 'callout', variant: 'exam', title: 'Python has no do-until',
            text: 'OCR’s exam language does have do ... until, so you may be asked about it on paper. Python does not, which is why in practice you use while. Know the one difference: do-until always runs the code at least once.',
          },
        ],
      },
    ],
    keyTerms: [
      { term: 'Sequence', definition: 'Instructions carried out one after another in order.' },
      { term: 'Selection', definition: 'A construct where the program chooses which instructions to run, based on a condition.' },
      { term: 'Iteration', definition: 'Repeating a block of code. Can be count-controlled or condition-controlled.' },
      { term: 'Count-controlled loop', definition: 'A loop that repeats a set number of times.' },
      { term: 'Condition-controlled loop', definition: 'A loop that repeats until or while a condition is met, so the number of repeats is not known in advance.' },
      { term: 'MOD', definition: 'The remainder after a whole-number division. 17 MOD 5 = 2.' },
      { term: 'DIV', definition: 'The whole-number part of a division. 17 DIV 5 = 3.' },
      { term: 'Variable', definition: 'A named location in memory whose value can change while the program is running.' },
      { term: 'Constant', definition: 'A named value that cannot change while the program is running.' },
      { term: 'Assignment', definition: 'Giving a variable a value. In code the equals sign means "becomes".' },
      { term: 'Comment', definition: 'A line ignored by the computer, written to explain the code to a human reading it later.', examWording: 'makes the program easier for a human to understand and maintain' },
      { term: 'Syntax error', definition: 'Code that breaks the rules of the language, so it cannot be translated or run at all.', examWording: 'breaks the rules of the language so the program will not run' },
      { term: 'Logic error', definition: 'Code that runs but produces the wrong output. Only testing finds these.', examWording: 'the program runs but gives an incorrect result' },
      { term: 'Shell', definition: 'The console where a program\u2019s output and error messages appear. Nothing typed here is saved.' },
    ],
    examTips: [
      'On "state the output" questions, look first at whether the thing is inside quotation marks. Inside means printed as text; outside means worked out.',
      'When asked to correct a line of code, write out the whole corrected line, not just a description of the fix. The mark is usually one for identifying and one for correcting.',
      'For a syntax-versus-logic-error question, the giveaway is whether the program runs at all.',
      'Python is case sensitive. Print, PRINT and print are three different things, and only one of them exists.',
    ],
    commonMistakes: [
      'Saying a comment "makes the code work better". It changes nothing about how the program runs — it is there for the human reader.',
      'Reading print("7" + "3") as 10. Both are strings, so they are joined: 73.',
      'Calling a missing bracket a logic error. If it will not run, it is a syntax error.',
      'Writing code in the shell and then having nothing to hand in.',
    ],
    resources: [
      { id: 'cs-r-0030', title: 'PMT: 2.2 Programming fundamentals — topic questions', description: 'Real past-paper questions by topic, 2020–2024. Set A.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/OCR/2-Computational-thinking-algorithms-and-programming/Set-A/2.2%20Programming%20Fundamentals%20QP.pdf', provider: 'Physics & Maths Tutor', kind: 'past-paper', verified: false, free: true },
      { id: 'cs-r-0031', title: 'PMT: 2.2 Programming fundamentals — mark scheme', description: 'The mark scheme for the questions above.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Topic-Qs/OCR/2-Computational-thinking-algorithms-and-programming/Set-A/2.2%20Programming%20Fundamentals%20MS.pdf', provider: 'Physics & Maths Tutor', kind: 'past-paper', verified: false, free: true },
      { id: 'cs-r-0032', title: 'PMT: 2.2 Programming fundamentals — summary notes', description: 'Condensed notes covering the whole of 2.2.', url: 'https://pmt.physicsandmathstutor.com/download/Computer-Science/GCSE/Notes/OCR/2-Computational-thinking-algorithms-and-programming/Summary-Notes/2.2%20Programming%20fundamentals.pdf', provider: 'Physics & Maths Tutor', kind: 'revision-guide', verified: false, free: true },
      { id: 'cs-r-0033', title: 'PMT: 2.2 Programming fundamentals — flashcards', description: 'Self-testing flashcards covering the whole of 2.2.', url: 'https://www.physicsandmathstutor.com/computer-science-revision/gcse-ocr/computational-thinking-algorithms-and-programming/programming-fundamentals-flashcards', provider: 'Physics & Maths Tutor', kind: 'quizlet', verified: false, free: true },
      { id: 'cs-r-0034', title: 'Isaac Computer Science', description: 'Self-marking programming questions that tell you instantly whether you are right.', url: 'https://isaaccomputerscience.org', provider: 'Isaac Computer Science', kind: 'practice', verified: true, free: true },
    ],
  },
  // =========================================================================
  {
    topicCode: '1.2.3',
    title: 'Units',
    summary:
      'How big is data, and how do you work it out? This topic is the units (bit to petabyte), why everything has to be binary, and the three file-size formulas. The calculations are formulaic, so they are some of the safest marks on Paper 1 if you show every step.',
    estimatedMinutes: 30,
    sections: [
      {
        id: 'units-table',
        title: 'The units of data storage',
        points: ['1.2.3a'],
        blocks: [
          {
            type: 'table',
            headers: ['Unit', 'Size', 'Symbol'],
            rows: [
              ['Bit', 'A single 1 or 0', 'b'],
              ['Nibble', '4 bits', ''],
              ['Byte', '8 bits', 'B'],
              ['Kilobyte', '1,000 bytes (or 1 KB)', 'KB'],
              ['Megabyte', '1,000 KB', 'MB'],
              ['Gigabyte', '1,000 MB', 'GB'],
              ['Terabyte', '1,000 GB', 'TB'],
              ['Petabyte', '1,000 TB', 'PB'],
            ],
          },
          {
            type: 'callout', variant: 'tip', title: 'Remember the order',
            text: 'Bit, Nibble, Byte, Kilo, Mega, Giga, Tera, Peta. Each one is 1,000 times the one before it, apart from the first three. A silly sentence helps: "Big Nasty Bears Kill Men Gladly, Then Pounce."',
          },
          {
            type: 'callout', variant: 'exam', title: '1,000 or 1,024?',
            text: 'The spec says using 1,024 for conversions and calculations is acceptable. Use 1,000 unless the question says otherwise, and write down which one you used so the marks are safe either way.',
          },
          {
            type: 'list',
            items: [
              'Going from a SMALLER unit to a BIGGER one: divide (bytes to kB: ÷ 1,000).',
              'Going from a BIGGER unit to a SMALLER one: multiply (MB to kB: × 1,000).',
              'Bits to bytes: ÷ 8. Bytes to bits: × 8.',
            ],
          },
          {
            type: 'worked-example',
            question: 'Convert 4.5 GB to MB, and 36,000 bits to bytes.',
            steps: [
              'GB to MB is going to a smaller unit, so multiply: 4.5 × 1,000 = 4,500.',
              'Bits to bytes: 36,000 ÷ 8 = 4,500.',
            ],
            answer: '4,500 MB, and 4,500 bytes',
          },
        ],
      },
      {
        id: 'why-binary',
        title: 'Why data must be binary',
        points: ['1.2.3b'],
        blocks: [
          { type: 'prose', text: 'A computer is built from billions of tiny switches (transistors) which are either on or off. Binary has two values, 1 and 0, so it matches the hardware exactly. Text, images, sound and instructions all have to be converted into binary before the computer can process or store them.' },
          {
            type: 'callout', variant: 'exam', title: 'The mark-scheme sentence',
            text: 'Computers are made of electronic circuits/switches that are either on or off, so they can only process data that is in binary (1s and 0s). Anything else (text, images, sound) has to be converted into binary first.',
          },
          { type: 'prose', text: 'Storage devices have a fixed capacity. A 64 GB memory card cannot hold 65 GB, so to know whether a set of files fits you have to calculate how much space they need.' },
        ],
      },
      {
        id: 'file-size-calcs',
        title: 'File size calculations',
        points: ['1.2.3c'],
        blocks: [
          {
            type: 'table',
            headers: ['File', 'Formula (answer is in bits)'],
            rows: [
              ['Text', 'bits per character × number of characters'],
              ['Image', 'colour depth × image height (px) × image width (px)'],
              ['Sound', 'sample rate × duration (s) × bit depth'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'The answer comes out in BITS',
            text: 'Every formula gives bits. If the question asks for bytes, kB or MB you MUST divide by 8 first and then by 1,000 for each step up. Forgetting the ÷ 8 is the single commonest lost mark in this topic.',
          },
          {
            type: 'worked-example',
            question: 'A text file holds 2,500 characters in 8-bit ASCII. Calculate its size in kB.',
            steps: [
              '8 × 2,500 = 20,000 bits',
              '20,000 ÷ 8 = 2,500 bytes',
              '2,500 ÷ 1,000 = 2.5 kB',
            ],
            answer: '2.5 kB',
          },
          {
            type: 'worked-example',
            question: 'An image is 1,200 pixels wide and 800 pixels high with a colour depth of 24 bits. Calculate its size in MB.',
            steps: [
              '1,200 × 800 = 960,000 pixels',
              '960,000 × 24 = 23,040,000 bits',
              '23,040,000 ÷ 8 = 2,880,000 bytes',
              '2,880,000 ÷ 1,000,000 = 2.88 MB',
            ],
            answer: '2.88 MB',
          },
          {
            type: 'worked-example',
            question: 'A sound file is 10 seconds long, with a sample rate of 44,100 Hz and a bit depth of 16. Calculate its size in kB.',
            steps: [
              '44,100 × 10 = 441,000 samples',
              '441,000 × 16 = 7,056,000 bits',
              '7,056,000 ÷ 8 = 882,000 bytes',
              '882,000 ÷ 1,000 = 882 kB',
            ],
            answer: '882 kB',
          },
          {
            type: 'worked-example',
            question: 'A 16 GB memory card is used to store images of 2.88 MB each. How many whole images fit?',
            steps: [
              'Convert the card to MB: 16 × 1,000 = 16,000 MB',
              '16,000 ÷ 2.88 = 5,555.5…',
              'Only whole images fit, so round DOWN.',
            ],
            answer: '5,555 images',
          },
          {
            type: 'callout', variant: 'tip', title: 'Metadata allowance',
            text: 'The spec says an allowance for metadata may be included. If a question gives you a number of extra bytes for metadata, add them on at the end, once the answer is in bytes.',
          },
        ],
      },
    ],
    keyTerms: [
      { term: 'Bit', definition: 'The smallest unit of data: a single 1 or 0.' },
      { term: 'Nibble', definition: 'Four bits.' },
      { term: 'Byte', definition: 'Eight bits.' },
      { term: 'Capacity', definition: 'The maximum amount of data a storage device can hold.' },
      { term: 'Colour depth', definition: 'The number of bits used to store the colour of each pixel.' },
      { term: 'Sample rate', definition: 'The number of samples taken per second, measured in hertz (Hz).' },
      { term: 'Bit depth', definition: 'The number of bits available to store each sample of sound.' },
    ],
    examTips: [
      'Write the formula first, then put numbers in. Method marks are given for the formula and for each stage.',
      'Set out every calculation as a column of lines, one operation per line, ending with the unit.',
      'After you get an answer in bits, circle the word that tells you which unit the question wants and divide until you get there.',
      'Check your size sanity: a 3-minute song of a few MB is sensible, a 3-minute song of 3 TB is a slip.',
    ],
    commonMistakes: [
      'Forgetting to divide by 8 to go from bits to bytes.',
      'Dividing by 8 when going from bytes to bits. It is multiply by 8.',
      'Forgetting to convert minutes to seconds in sound calculations.',
      'Rounding UP when asked how many whole files fit. You cannot store part of a file.',
      'Mixing 1,000 and 1,024 within the same calculation.',
    ],
    resources: [
      csnewbs('cs-r-0040', 'CSNewbs: Data representation', 'Units, file size calculations and worked examples, from the CSNewbs OCR course.'),
      { id: 'cs-r-0041', title: 'Isaac Computer Science', description: 'Self-marking questions on data units and file size.', url: 'https://isaaccomputerscience.org', provider: 'Isaac Computer Science', kind: 'practice', verified: true, free: true },
    ],
  },

  // =========================================================================
  {
    topicCode: '2.2.2',
    title: 'Data types',
    summary:
      'Every value in a program has a type, and the type decides what you can do with it. This topic is the five types, choosing the right one for a scenario, and casting, which is how you change a value from one type to another. Casting questions are very predictable, and almost always involve input() returning a string.',
    estimatedMinutes: 25,
    sections: [
      {
        id: 'the-types',
        title: 'The five data types',
        points: ['2.2.2a'],
        blocks: [
          {
            type: 'table',
            headers: ['Data type', 'Python', 'What it stores', 'Example'],
            rows: [
              ['Integer', 'int', 'A whole number', '42, -7, 0'],
              ['Real', 'float', 'A number with a decimal part', '3.14, -0.5, 2.0'],
              ['Boolean', 'bool', 'True or False and nothing else', 'True'],
              ['Character', 'str (length 1)', 'A single letter, digit or symbol', '"A"'],
              ['String', 'str', 'A sequence of characters (text)', '"Harry"'],
            ],
          },
          {
            type: 'callout', variant: 'exam', title: '"Real" is the OCR word',
            text: 'OCR calls decimal numbers "real". Python calls them float. In the written paper write "real", and say "integer" rather than "int".',
          },
          { type: 'prose', text: 'Choosing a type for a given scenario is a regular 1-mark-each question. Ask two things: is it a number I will do sums with, and does it have a decimal part?' },
          {
            type: 'table',
            headers: ['Data', 'Best type', 'Why'],
            rows: [
              ['A person’s age in years', 'Integer', 'A whole number, and you may do sums with it'],
              ['The price of an item, £4.99', 'Real', 'Has a decimal part'],
              ['Whether a user is logged in', 'Boolean', 'Only two possible values'],
              ['A student’s grade letter', 'Character', 'A single letter'],
              ['A person’s name', 'String', 'Text of any length'],
              ['A phone number, 07700 900123', 'String', 'You never do sums with it, and a leading 0 would be lost in an integer'],
              ['A postcode', 'String', 'Mixes letters and digits'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'The phone number trap',
            text: 'A phone number looks like a number but is a string. The test is: would you ever add two of them together? No, and an integer would drop the leading zero. Always give that reason.',
          },
        ],
      },
      {
        id: 'casting',
        title: 'Casting',
        points: ['2.2.2b'],
        blocks: [
          { type: 'prose', text: 'Casting converts a value from one data type to another. It is temporary: the cast gives you a new value of the new type, while the original variable stays as it was unless you assign the result back.' },
          {
            type: 'table',
            headers: ['Cast', 'Does', 'Example', 'Result'],
            rows: [
              ['int()', 'Makes a whole number. From a real it chops off the decimal part, it does not round', 'int(3.9)', '3'],
              ['int()', 'From a string of digits', 'int("42")', '42'],
              ['float()', 'Makes a real number', 'float(4)', '4.0'],
              ['str()', 'Makes a string', 'str(15)', '"15"'],
              ['bool()', 'Makes a Boolean', 'bool(1)', 'True'],
            ],
          },
          {
            type: 'callout', variant: 'warning', title: 'input() always returns a string',
            text: 'Whatever the user types, even 25, comes back as the string "25". You cannot do arithmetic on it until you cast it. This is the reason casting exists in nearly every beginner program.',
          },
          {
            type: 'code', language: 'python', caption: 'The crash, and the fix',
            code: 'age = input("Age: ")\nnextYear = age + 1          # TypeError: you cannot add a string and an integer\n\nage = int(input("Age: "))   # cast the input straight away\nnextYear = age + 1          # works',
          },
          {
            type: 'code', language: 'python', caption: 'Trace these. Check what is a string and what is a number',
            code: 'print("7" + "3")             # 73   two strings are joined\nprint(int("7") + int("3"))   # 10   two integers are added\nprint(str(7) + str(3))       # 73   cast to strings, so they join\nprint(int(9.99))             # 9    chopped, not rounded\nprint(float(4))              # 4.0',
          },
          {
            type: 'callout', variant: 'exam', title: 'Where casting is useful',
            text: 'Two answers that earn the mark. 1: to do arithmetic on a number the user typed in, because input() gives a string. 2: to join a number onto text for output, e.g. "You are " + str(age) + " years old", because you cannot join a string to an integer directly.',
          },
        ],
      },
    ],
    keyTerms: [
      { term: 'Integer', definition: 'A data type for whole numbers.' },
      { term: 'Real', definition: 'A data type for numbers with a decimal part (float in Python).' },
      { term: 'Boolean', definition: 'A data type with only two values: True or False.' },
      { term: 'Character', definition: 'A data type for a single letter, digit or symbol.' },
      { term: 'String', definition: 'A data type for a sequence of characters, i.e. text.' },
      { term: 'Casting', definition: 'Converting a value from one data type to another.', examWording: 'changing the data type of a value, e.g. a string to an integer' },
    ],
    examTips: [
      'For "choose a data type" questions give the type AND a short reason. Where the reason is "it has a decimal part" or "it is text", that is the mark.',
      'In a trace question, mark every value as number or string before you work out the output.',
      'If a program crashes on a calculation using input(), the fix is nearly always to cast with int() or float().',
      'Write "real", not "decimal" or "float", on the written paper.',
    ],
    commonMistakes: [
      'Choosing integer for a phone number.',
      'Saying int(3.9) is 4. It is 3, the decimal part is removed.',
      'Calling a single letter a string. In OCR terms it is a character, though a one-character string is accepted in Python.',
      'Forgetting to cast the result of input() before doing a sum with it.',
      'Casting without assigning the result back. int(age) on its own line changes nothing.',
    ],
    resources: [
      csnewbs('cs-r-0042', 'CSNewbs: Programming basics', 'Data types, casting and input, with Python examples.'),
      { id: 'cs-r-0043', title: 'Isaac Computer Science', description: 'Self-marking questions on data types.', url: 'https://isaaccomputerscience.org', provider: 'Isaac Computer Science', kind: 'practice', verified: true, free: true },
    ],
  },
]
