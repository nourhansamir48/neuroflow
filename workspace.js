const chapters = [
  {
    name: "Introduction",
    title: "The learning mind.",
    introduction:
      "Learning is not simply about receiving information. It is an active process of understanding, connecting, and remembering.",
    paragraphs: [
      "Every day, we interact with large amounts of information. From reading an article to learning a new programming concept, our minds continuously select and organize what we encounter.",
      "The design of a digital interface can influence how easily we interact with that information. Clear organization, readable text, and meaningful navigation may help reduce unnecessary effort.",
      "Neuroflow explores these ideas through a flexible reading environment inspired by cognitive science and human-computer interaction.",
    ],
    takeaway:
      "A thoughtful learning environment gives people more control over how they interact with information.",
  },
  {
    name: "Cognitive load",
    title: "Understanding cognitive load.",
    introduction:
      "Learning requires mental effort, and our capacity to process unfamiliar information is limited.",
    paragraphs: [
      "Cognitive load theory explores the demands that learning activities place on working memory. Complex material can require considerable effort, especially when it is unfamiliar.",
      "Unnecessary visual elements, confusing instructions, and poorly organized information may introduce additional demands that are unrelated to the learning goal.",
      "Breaking information into meaningful sections and presenting clear instructions can help learners manage these demands. However, the most suitable approach depends on the person, the material, and the task.",
    ],
    takeaway:
      "Reduce unnecessary complexity without removing the meaningful challenge of learning.",
  },
  {
    name: "Attention",
    title: "Making space for attention.",
    introduction:
      "Attention helps us select information that is relevant to our current goals.",
    paragraphs: [
      "Digital environments often contain competing elements, such as notifications, animations, navigation menus, and unrelated content.",
      "A focused interface can reduce some of these competing demands by keeping relevant information visible and making secondary elements less prominent.",
      "Attention varies across individuals and situations. A design that feels comfortable for one person may not be ideal for another, which makes user-controlled customization important.",
    ],
    takeaway:
      "A focused interface should support attention without assuming it knows what the user is experiencing.",
  },
  {
    name: "Working memory",
    title: "Working with working memory.",
    introduction:
      "Working memory allows us to temporarily maintain and manipulate information while performing a task.",
    paragraphs: [
      "When reading a complex explanation, we may need to remember earlier ideas while interpreting new ones. This places demands on working memory.",
      "Clear headings, meaningful summaries, and accessible navigation can help users revisit information without relying entirely on memory.",
      "The ability to pause, review, and move through content at a comfortable pace gives learners more flexibility when dealing with complex material.",
    ],
    takeaway:
      "Make important information easy to revisit instead of requiring users to remember everything.",
  },
  {
    name: "Putting it together",
    title: "Finding your own flow.",
    introduction:
      "There is no single interface that works perfectly for every learner.",
    paragraphs: [
      "A flexible digital environment can offer different ways to read, navigate, and interact with information while allowing users to choose what works for them.",
      "Behavioral indicators, such as reading activity and task responses, may provide useful information about interaction patterns. Self-reported feedback can add personal context.",
      "These indicators do not directly measure brain activity or reveal a person's cognitive state. Neuroflow uses them to explore user-controlled interface adaptations rather than make neurological assessments.",
    ],
    takeaway: "Adaptation should support user autonomy, not replace it.",
  },
];

const storageKey = "neuroflow-reading-v1";

const chapterList = document.getElementById("chapterList");
const chapterNumber = document.getElementById("chapterNumber");
const chapterTitle = document.getElementById("chapterTitle");
const chapterIntroduction = document.getElementById("chapterIntroduction");
const chapterContent = document.getElementById("chapterContent");
const chapterTakeaway = document.getElementById("chapterTakeaway");
const readingTime = document.getElementById("readingTime");

const progressBar = document.getElementById("readingProgress");
const progressPercentage = document.getElementById("progressPercentage");
const progressText = document.getElementById("progressText");

const previousButton = document.getElementById("previousButton");
const completeButton = document.getElementById("completeButton");
const resetButton = document.getElementById("resetProgress");
const completionMessage = document.getElementById("completionMessage");

let currentChapter = 0;
let completedChapters = new Set();
let storageAvailable = true;

function loadProgress() {
  try {
    const savedProgress = JSON.parse(localStorage.getItem(storageKey));

    if (!savedProgress) {
      return;
    }

    if (
      Number.isInteger(savedProgress.currentChapter) &&
      savedProgress.currentChapter >= 0 &&
      savedProgress.currentChapter < chapters.length
    ) {
      currentChapter = savedProgress.currentChapter;
    }

    if (Array.isArray(savedProgress.completedChapters)) {
      completedChapters = new Set(
        savedProgress.completedChapters.filter(
          (index) =>
            Number.isInteger(index) && index >= 0 && index < chapters.length,
        ),
      );
    }
  } catch {
    storageAvailable = false;
  }
}

function saveProgress() {
  const progress = {
    currentChapter,
    completedChapters: [...completedChapters],
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));

    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

function updateProgress() {
  const completed = completedChapters.size;

  const percentage = Math.round((completed / chapters.length) * 100);

  progressBar.value = percentage;
  progressPercentage.textContent = `${percentage}%`;

  progressText.textContent = `${completed} of ${chapters.length} chapters completed`;
}

function renderChapterList() {
  chapterList.replaceChildren();

  chapters.forEach((chapter, index) => {
    const button = document.createElement("button");
    const number = document.createElement("span");
    const name = document.createElement("span");
    const status = document.createElement("span");

    button.className = "chapter-button";
    number.className = "chapter-index";
    status.className = "chapter-status";

    number.textContent = String(index + 1).padStart(2, "0");
    name.textContent = chapter.name;

    const isCompleted = completedChapters.has(index);

    status.textContent = isCompleted ? "✓" : "○";
    status.setAttribute("aria-hidden", "true");

    status.id = `chapter-status-${index}`;
status.setAttribute("aria-label", isCompleted ? "Completed" : "Not completed");
button.setAttribute("aria-describedby", status.id);

    if (index === currentChapter) {
      button.classList.add("active");
      button.setAttribute("aria-current", "step");
    }

    button.append(number, name, status);

    button.addEventListener("click", () => {
      openChapter(index);
    });

    chapterList.appendChild(button);
  });
}

function renderChapter() {
  const chapter = chapters[currentChapter];

  chapterNumber.textContent = `Chapter ${String(currentChapter + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;

  chapterTitle.textContent = chapter.title;
  chapterIntroduction.textContent = chapter.introduction;
  chapterTakeaway.textContent = chapter.takeaway;

  chapterContent.replaceChildren();

  chapter.paragraphs.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    chapterContent.appendChild(paragraph);
  });

  const fullText = [
    chapter.title,
    chapter.introduction,
    ...chapter.paragraphs,
    chapter.takeaway,
  ].join(" ");

  const wordCount = fullText.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));

  readingTime.textContent = `~${minutes} min read`;

  previousButton.disabled = currentChapter === 0;

  const isLastChapter = currentChapter === chapters.length - 1;
  const isCompleted = completedChapters.has(currentChapter);

  completeButton.disabled = isLastChapter && isCompleted;

  if (isLastChapter) {
    completeButton.textContent = isCompleted
      ? "Chapter completed ✓"
      : "Complete chapter ✓";
  } else {
    completeButton.textContent = isCompleted
      ? "Continue →"
      : "Complete & continue →";
  }

  if (!storageAvailable) {
    completionMessage.textContent =
      "Progress may not be saved after leaving this page.";
  } else if (completedChapters.size === chapters.length) {
    completionMessage.textContent = "Reading journey completed. Well done!";
  } else {
    completionMessage.textContent = "";
  }

  renderChapterList();
  updateProgress();
}

function openChapter(index) {
  if (index < 0 || index >= chapters.length) {
    return;
  }

  currentChapter = index;

  saveProgress();
  renderChapter();

  chapterTitle.focus({ preventScroll: true });

  document.getElementById("readingContent").scrollIntoView({
    block: "start",
  });
}

previousButton.addEventListener("click", () => {
  openChapter(currentChapter - 1);
});

completeButton.addEventListener("click", () => {
  completedChapters.add(currentChapter);

  if (currentChapter < chapters.length - 1) {
    openChapter(currentChapter + 1);
  } else {
    saveProgress();
    renderChapter();
  }
});

resetButton.addEventListener("click", () => {
  const confirmed = window.confirm(
    "Reset your reading progress? This cannot be undone.",
  );

  if (!confirmed) {
    return;
  }

  currentChapter = 0;
  completedChapters.clear();

  openChapter(0);
});

loadProgress();
renderChapter();
