// Class 3 Computer, English medium (Adarsha Jatiya Bidiyaloy). Chapters 1-6 from the "Class 3 Computer - Orbit Tutorial Notes" (textbook pages 5-65).
// Question ids start with k3c<chapter>- so they never clash with other courses. `context` is hidden from students and only sent to the AI; notes are in our own words.
// The notes had the exercise ANSWERS but not every question's wording. Only questions whose full text is known are listed here:
// True/False statements, MCQ options, "Guess who I am" riddles and the picture questions (identify the tools, Ms Word window parts) are left out until the book photos are supplied; their answer keys stay in `context`.
const RULE = 'Write every answer in very simple English for a Class 3 child: short sentences and easy words. 1 mark = one line; 2 to 3 marks = 2 to 4 short sentences or points. Use only the facts listed here; if you are not sure, say the child should ask the teacher.';
const Q = (id, no, text, extra = {}) => ({ id, no, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c3-computer',
  subject: 'Computer',
  class: 3,
  medium: 'English',
  chapters: [
    {
      no: 1, title: 'Computer System', kind: 'Computer',
      context: `Chapter 1 "Computer System" (textbook pages 5-13). ${RULE}
A computer system is a machine used to generate information from the data we give it. The word Computer comes from the Greek word COMPUTE, which means to calculate. It does arithmetic and logical operations.
IPO cycle: a computer works on the theory of INPUT, PROCESSING, OUTPUT. Input: data and instruction entered with input devices (keyboard and mouse are the most common). Words, numbers, pictures or sounds are called data. Processing: the CPU (Central Processing Unit), the brain of the computer, works on the data to give meaningful information. Output: the result shown through output devices (monitor, printer). Example: input 68, 42, 55, 98, 45 and the instruction +, processing 68 + 42 + 55 + 98 + 45, output 308. Tea example: input water, milk, sugar, tea leaves; processing boiling; output a cup of tea.
Parts of the CPU: ALU (Arithmetic and Logical Unit) does arithmetic (add, subtract, multiply, divide) and logical work (greater or smaller); CU (Control Unit) controls all parts; MU (Memory Unit) stores data. Note: the book on page 7 prints ALU and MU the other way round; if the teacher follows the book, use the book's wording.
Storage: hard disk is the main storage device, fixed inside the CPU box; pen drive, CD and DVD can carry data from place to place.
Features: Speed (very fast), Storage (large amount of data), Accuracy (correct result every time), Diligence (tireless), Versatility (multipurpose, many tasks at the same time).
Answer keys: Fill in the blanks 1 Data 2 Brain 3 theory 4 Hard disk 5 Memory (book's wording; standard answer is ALU). True/False 1 False (MU = Memory Unit) 2 True 3 False (computer works on the IPO cycle) 4 True 5 False (pen drive, CD and DVD are storage devices). Choose the correct option 1 Output (ii) 2 Arithmetic and Logical Unit (iii) 3 input device (i) 4 Input (ii) 5 storage device (iii).
Make sentences (sample): A computer is a machine. Hard Disk is the main storage device of a computer. The keyboard and mouse are input devices of a computer. The monitor shows the output of a computer. The CPU is the brain of the computer.`,
      sections: [
        sec('Fill in the blanks (Hard disk, Memory, Brain, Data, theory)', 'ipo cycle input processing output for kids', [
          Q('k3c1-a1', 1, 'A computer can store large amount of ________ in its memory.'),
          Q('k3c1-a2', 2, 'CPU is also known as the ________ of the computer.'),
          Q('k3c1-a3', 3, 'Computer works on the ________ of IPO CYCLE.'),
          Q('k3c1-a4', 4, '________ is the main storage device of a computer.'),
          Q('k3c1-a5', 5, '________ unit performs all arithmetic calculation like addition, subtraction, multiplication and division.')
        ]),
        sec('Make one sentence using the word given below', 'parts of computer for kids', [
          Q('k3c1-b1', 1, 'Make one sentence using the word: Computer'),
          Q('k3c1-b2', 2, 'Make one sentence using the word: Hard Disk'),
          Q('k3c1-b3', 3, 'Make one sentence using the word: Input'),
          Q('k3c1-b4', 4, 'Make one sentence using the word: Output'),
          Q('k3c1-b5', 5, 'Make one sentence using the word: CPU')
        ]),
        sec('Give the full form of the following', 'cpu alu control unit memory unit for kids', [
          Q('k3c1-c1', 1, 'Give the full form of the following:', { parts: ['(a) ALU', '(b) CPU', '(c) IPO', '(d) MU', '(e) CU'] })
        ]),
        sec('Answer the following', 'features of computer speed accuracy diligence for kids', [
          Q('k3c1-d1', 1, 'What is a computer?'),
          Q('k3c1-d2', 2, 'How do you enter data and instruction into a computer?'),
          Q('k3c1-d3', 3, 'What are the features of a computer?'),
          Q('k3c1-d4', 4, 'What is Data?')
        ])
      ]
    },
    {
      no: 2, title: 'Hardware and Software', kind: 'Computer',
      context: `Chapter 2 "Hardware and Software" (textbook pages 14-22). ${RULE}
The two basic parts of a computer system are Hardware and Software. Body parts are like hardware; thinking skill is like software.
Hardware: the physical parts of a computer we can feel and touch. Three kinds: input, output and storage devices.
Input devices: Keyboard (insert data and instruction), Mouse (point, select and move objects on the screen), Scanner (reads data and turns it into digital form), Joystick (a vertical stick that controls movement on the screen by pushing; for games), Microphone (records sound), Light pen (shows menu options and draws).
Output devices: Monitor (looks like a TV, shows our work), Printer (prints our work), Speaker (to hear sound and music).
Storage devices: Hard disk (most important, stores huge data), Pen drive (very small but stores a lot), DVD (Digital Versatile Disc), CD (Compact Disk).
Software: the set of instructions or program; it cannot be seen or touched. Two types: System Software (controls all working of a computer; Operating Systems; like the driver of a bus, the computer cannot work without it) and Application Software (does a particular task for the user: Ms Paint for drawing, Ms WordPad for typing, Windows Media Player for music and movies; also Ms Excel, Ms PowerPoint, Adobe Photoshop).
Operating System examples: MS-DOS, Windows, Linux, UNIX.
Answer keys: Fill in the blanks 1 Hardware 2 Hard disk 3 Joystick 4 Program 5 Application. True/False 1 False (MS Word is application software) 2 False (Operating System is system software) 3 True 4 True 5 True (DVD = Digital Versatile Disc). Match: Storage device - DVD; MS WordPad - Application Software; Printer - Output device; Light Pen - Input device. Guess who I am: 1 Keyboard 2 Printer 3 Speaker 4 Microphone 5 Operating System.`,
      sections: [
        sec('Fill in the blanks (Joystick, Application, Hardware, Program, Hard disk)', 'hardware and software for kids', [
          Q('k3c2-a1', 1, 'The physical parts of a computer which we can feel and touch are called ________.'),
          Q('k3c2-a2', 2, '________ is the most important device of a computer which stores huge amount of data and information.'),
          Q('k3c2-a3', 3, '________ is a vertical stick that controls the movement on the screen by pushing.'),
          Q('k3c2-a4', 4, 'Software refers to the set of instruction or the ________.'),
          Q('k3c2-a5', 5, 'MS Paint is ________ software.')
        ]),
        sec('Match the following', 'input output storage devices for kids', [
          Q('k3c2-b1', 1, 'Match column A with column B.', { table: { head: ['A', 'B'], rows: [['Storage device', 'Input device'], ['MS WordPad', 'Output device'], ['Printer', 'DVD'], ['Light Pen', 'Application Software']] } })
        ]),
        sec('Answer the following', 'system software and application software for kids', [
          Q('k3c2-c1', 1, 'Differentiate between Hardware and Software.'),
          Q('k3c2-c2', 2, 'What is a Storage device? Give any two examples.'),
          Q('k3c2-c3', 3, 'Define Application software. Give any three examples.'),
          Q('k3c2-c4', 4, 'Define Operating System. Give examples.')
        ])
      ]
    },
    {
      no: 3, title: 'More on Windows', kind: 'Computer',
      context: `Chapter 3 "More on Windows". ${RULE}
Operating system: the most important software; without it we cannot even start a computer. It lets the hardware communicate and operate. Single User OS: used by one person on a personal computer (MS-DOS = Microsoft Disk Operating System, Mac = Macintosh Operating System, Windows 95, Windows XP, Windows 7, Windows 8). Multi User OS: used by more than one person through networking (UNIX, NETWARE, LINUX); used in big organisations like hospitals and railway stations.
Microsoft Windows: one of the most popular operating systems. When the computer is switched on, Windows loads into memory automatically; this is called booting.
Desktop: the very first screen when the computer starts; a collection of icons, folders, gadgets, mouse pointer, wallpaper and taskbar. Icons: small pictures on the desktop (My Computer, My Documents, Recycle Bin). Select an icon: single left click. Deselect: click on a blank space. Open: double-click or select and press Enter.
Taskbar: at the bottom of the desktop; Start button on the extreme left; buttons for open applications in the middle; notification area with clock, network, volume on the right.
Wallpaper: image in the background of the desktop. Change it: right click on desktop, Personalize, Desktop Background, choose a picture, Save changes.
Screen saver: an image or text that starts when the computer is idle for a short time; press any key or move the mouse to return. Change it: right click on desktop, Personalize, Screen saver, choose from the drop down, set the time, OK.
Answer keys: Fill in the blanks 1 Operating System 2 Single 3 Multi 4 Booting 5 taskbar. True/False 1 True 2 True 3 True 4 True 5 False (small pictures on the desktop are Icons). Match: Task bar - located at the bottom of the Desktop; Wallpaper - appears in background; Screen Saver - appears when the computer remains idle; Operating System - most important software of the system; Icons - small pictures on the Desktop.`,
      sections: [
        sec('Fill in the blanks (Multi, Operating System, taskbar, Booting, Single)', 'windows desktop icons taskbar for kids', [
          Q('k3c3-a1', 1, '________ enables the computer hardware to communicate and operate.'),
          Q('k3c3-a2', 2, 'Microsoft Disk Operating System and Macintosh Operating System are the examples of ________ User Operating System.'),
          Q('k3c3-a3', 3, '________ User Operating Systems are used in big organisations such as hospitals, railway stations, etc.'),
          Q('k3c3-a4', 4, 'The process of loading the operating system is called ________.'),
          Q('k3c3-a5', 5, 'The ________ is located at the bottom of the desktop.')
        ]),
        sec('Match the column', 'wallpaper and screen saver windows for kids', [
          Q('k3c3-b1', 1, 'Match column A with column B.', { table: { head: ['A', 'B'], rows: [['Task bar', 'i) Small pictures on the Desktop'], ['Wallpaper', 'ii) Appears on the screen whenever computer remains idle'], ['Screen Saver', 'iii) Located at the bottom of the Desktop'], ['Operating System', 'iv) Appears in background'], ['Icons', 'v) Most important software of the system']] } })
        ]),
        sec('Answer the following', 'single user and multi user operating system for kids', [
          Q('k3c3-c1', 1, 'How many types of Operating System are there? Name them.'),
          Q('k3c3-c2', 2, 'Write any two examples of Single User OS and Multi User OS.'),
          Q('k3c3-c3', 3, 'Define Desktop.'),
          Q('k3c3-c4', 4, 'What is a Screen Saver?'),
          Q('k3c3-c5', 5, 'What are the things you see on the Desktop?')
        ])
      ]
    },
    {
      no: 4, title: 'Working with MS Paint', kind: 'Computer',
      context: `Chapter 4 "Working with MS Paint" (textbook pages 36-46; pages 38-39 were blurry). ${RULE}
MS Paint is software used to create or draw and colour pictures on the computer. Start Paint: Start, All Programs, Accessories, Paint.
Tools: pencil, eraser, fill with colour, colour picker, magnifier (zoom), text (A). Kite drawing: diamond shape from the shapes group, curve tool, line tool. Colour: choose Fill with colour, pick a colour, click the part.
Cut removes the selected portion (like scissors): Home tab, Select, select the portion, Cut. Copy copies a part or the complete image to another location or the same window: Home tab, Select, select, Copy. Paste inserts the copied object at the place you want.
Shortcut keys: Cut Ctrl + X, Copy Ctrl + C, Paste Ctrl + V, Save Ctrl + S, Open Ctrl + O, New Ctrl + N.
New file: File, New. Save: File, Save, type the file name, Save. Open an old file: File, Open, choose the file.
Answer keys: Fill in the blanks 1 Accessories 2 Diamond 3 Cut 4 Copy 5 Paste. True/False 1 False (it is important to save your work) 2 False (Paste inserts the copied object, not Save) 3 True 4 True 5 False (the drawing program is Ms Paint). Identify the tools: 1 Fill with colour 2 Text 3 Colour picker 4 Pencil 5 Eraser.`,
      sections: [
        sec('Fill in the blanks (Copy, Diamond, Paste, Cut, Accessories)', 'ms paint for kids', [
          Q('k3c4-a1', 1, 'To start Ms Paint click on Start button, then All Program, then ________, then Paint.'),
          Q('k3c4-a2', 2, 'You can draw a kite by using a ________ shape from the shapes group.'),
          Q('k3c4-a3', 3, '________ command is used to remove the selected portion from the image.'),
          Q('k3c4-a4', 4, '________ command helps you to copy a part or complete image to another location or in the same window.'),
          Q('k3c4-a5', 5, '________ command is used to insert the copied object or portion to the place you want to paste.')
        ]),
        sec('Shortcut keys', 'cut copy paste shortcut keys for kids', [
          Q('k3c4-b1', 1, 'Write the shortcut key to:', { parts: ['(a) Copy', '(b) Paste', '(c) Cut', '(d) Open a file', '(e) Save a file'] })
        ]),
        sec('Answer the following', 'how to draw in ms paint for kids', [
          Q('k3c4-c1', 1, 'Write the steps to start Ms Paint.'),
          Q('k3c4-c2', 2, 'Write the steps to save a file.'),
          Q('k3c4-c3', 3, 'Define Copy command.'),
          Q('k3c4-c4', 4, 'Which shape tool is used for drawing a kite?'),
          Q('k3c4-c5', 5, 'What is Ms Paint?')
        ])
      ]
    },
    {
      no: 5, title: 'Working with Calculator', kind: 'Computer',
      context: `Chapter 5 "Working with Calculator" (textbook pages 47-58). ${RULE}
Calculator is an electronic hardware device or software which can do mathematical calculations such as addition, subtraction, multiplication or division. Open it: Start, All Programs, Accessories, Calculator.
4 main modes: Standard (default, like a usual portable calculator; Alt + 1), Scientific (complex mathematical or scientific calculations; Alt + 2), Programming or Programmer (bases binary, octal, hexadecimal, decimal and converting values from one base to another; Alt + 3), Statistics (statistics problems, fewer functions; Alt + 4). Change mode from the View menu.
Steps: type the first number, click the symbol (+, -, * or /), type the second number, click Enter (=). 50 + 40 = 90; 60 - 9 = 51; 16 * 5 = 80; 60 / 12 = 5.
More options: Unit conversion (angle, pressure, volume, time; 1 hour = 60 minutes), Date calculation (difference between two dates; exact days of your age), Worksheets (mortgage, vehicle lease, fuel economy).
Answer keys: Fill in the blanks 1 Software 2 Standard 3 Scientific 4 Programming 5 Calculation. True/False 1 False (Ms Paint is for drawing; Calculator is for calculation) 2 False (Standard is the default mode) 3 True 4 True 5 False (you can find the exact days of your age with Date calculation). Name the mode: 1 Standard 2 Scientific 3 Programming. Symbols: a) / b) + c) - d) -. Lab: 50 + 60 = 110; 112 + 95 = 207; 525 / 5 = 105; 55 * 25 = 1375; 500 - 236 = 264.`,
      sections: [
        sec('Fill in the blanks (Scientific, Calculation, Software, Programming, Standard)', 'computer calculator for kids', [
          Q('k3c5-a1', 1, 'Calculator is an electronic hardware device or ________.'),
          Q('k3c5-a2', 2, '________ mode is the default mode.'),
          Q('k3c5-a3', 3, '________ mode helps you to solve complex mathematical or other scientific calculations.'),
          Q('k3c5-a4', 4, 'Binary, octal, hexadecimal and decimal are related to ________ mode.'),
          Q('k3c5-a5', 5, 'Calculator is a program which is used for ________.')
        ]),
        sec('Name the mode for the following tasks', 'calculator standard scientific mode for kids', [
          Q('k3c5-b1', 1, 'Name the mode for the following tasks:', { parts: ['(a) For addition or subtraction', '(b) For doing complex calculation', '(c) To change values from one base to another'] })
        ]),
        sec('Differentiate between', 'calculator modes for kids', [
          Q('k3c5-c1', 1, 'Differentiate between Standard mode and Scientific mode.'),
          Q('k3c5-c2', 2, 'Differentiate between Programming mode and Statistics mode.')
        ]),
        sec('Answer the following', 'how to use calculator on computer for kids', [
          Q('k3c5-d1', 1, 'What is Calculator?'),
          Q('k3c5-d2', 2, 'Write the steps to open calculator.'),
          Q('k3c5-d3', 3, 'Write the steps to multiply the number 16 and 5.'),
          Q('k3c5-d4', 4, 'Write the step to divide the number 60 and 12.')
        ]),
        sec('Observe and put the correct symbol', 'addition subtraction symbols calculator for kids', [
          Q('k3c5-e1', 1, 'Observe and put the correct symbol (+, -, *, /) for the following:', { table: { head: ['', '1st number', 'Symbol', '2nd number', 'Answer'], rows: [['a)', '20', '?', '4', '5'], ['b)', '126', '?', '14', '140'], ['c)', '225', '?', '50', '175'], ['d)', '10', '?', '5', '5']] } }),
          Q('k3c5-e2', 2, 'Open the calculator and solve:', { parts: ['(a) 50 + 60', '(b) 112 + 95', '(c) 525 / 5', '(d) 55 * 25', '(e) 500 - 236'] })
        ])
      ]
    },
    {
      no: 6, title: 'Introduction to MS Word', kind: 'Computer',
      context: `Chapter 6 "Introduction to MS Word" (textbook pages 59-65). ${RULE}
Microsoft Word (Ms Word) is very popular word processing software, used to create documents like letters, reports, stories and poems.
Features: type a document and save it; change the text now or later; insert a picture; make it attractive with styles and effects; spelling and grammar check; copy and move text; print.
Start Ms Word: Start button, All Programs, Microsoft Office, Microsoft Word 2007.
Window parts: Title Bar (top most blue bar showing the title), Microsoft Office Button (upper left corner; new, open, save and other tasks), Quick Access Toolbar (on the title bar; Save, Undo, Redo by default; more can be added), Ribbon (below the title bar; Tabs and Groups), Ruler (horizontal measures the width of the page, vertical measures the height), Document Area (where we type, edit and format), Scroll Bars (horizontal moves the display right or left, vertical moves it up or down), Cursor, Status Bar.
Answer keys: Fill in the blanks 1 Word 2 Documents 3 Picture 4 Ribbon 5 Title bar. True/False 1 False (Microsoft Word is word processing software; Paint is for drawing) 2 True 3 False (the vertical ruler measures the height) 4 True 5 False (you can save your work in Ms Word).`,
      sections: [
        sec('Fill in the blanks (Documents, Ribbon, Picture, Title bar, Word)', 'ms word for kids', [
          Q('k3c6-a1', 1, 'Microsoft Word is very popular ________ processing software.'),
          Q('k3c6-a2', 2, 'Ms Word is used to create ________ like letters, reports, stories, poems etc.'),
          Q('k3c6-a3', 3, 'You can insert ________ or image in the document.'),
          Q('k3c6-a4', 4, 'The ________ contains two parts: Tabs and Groups.'),
          Q('k3c6-a5', 5, '________ is the top most bar of the window.')
        ]),
        sec('Answer the following', 'ms word window parts for kids', [
          Q('k3c6-b1', 1, 'Define Microsoft Word.'),
          Q('k3c6-b2', 2, 'Write the steps to start Ms Word.'),
          Q('k3c6-b3', 3, 'What is Microsoft Office Button?'),
          Q('k3c6-b4', 4, 'Name all the components of Ms Word Window.'),
          Q('k3c6-b5', 5, 'Differentiate between Ruler and Scroll Bar.')
        ])
      ]
    }
  ]
};
