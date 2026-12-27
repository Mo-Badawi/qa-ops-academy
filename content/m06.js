/* m06. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m06", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Version Control", eyebrow:"Sector: Version Control Foundations",
    badge:"VCS Recruit",
    story:"The Handler opens the Git module. <b>\u201cBefore Git itself, recruit, you need to understand what a Version Control System even is.\u201d</b>",
    objectives:["Define what a Version Control System (VCS) is","Distinguish centralized vs distributed VCS","Understand why teams need version history"],
    explainHTML:`
      <p>A <strong>Version Control System (VCS)</strong> tracks changes to files over time, letting teams see history, revert changes, and collaborate without overwriting each other's work.</p>
      <p><strong>Centralized</strong> VCS (like older tools) keeps one central server holding the only full history. <strong>Distributed</strong> VCS, like Git, gives every developer a full local copy of the entire project history.</p>`,
    tip:"Even solo developers benefit from version control — it's not just a team feature.",
    mistake:"Treating version control as 'just a backup' — it's really a full collaboration and history system, not merely a backup mechanism.",
    example:"Without version control, two developers editing the same file might silently overwrite each other's work; with it, both changes are tracked and can be merged.",
    activity:{ type:"cards", instructions:"Tag each statement as describing Centralized or Distributed version control, then check your work.", tags:["Centralized","Distributed"],
      items:[
        {label:"One central server holds the only full history", answer:"s1"},
        {label:"Every developer has a full local copy of history", answer:"s2"},
        {label:"If the central server goes down, history access can be lost", answer:"s1"},
        {label:"Developers can work and commit offline", answer:"s2"}
      ]},
    quiz:[
      {q:"A Version Control System primarily tracks...", opts:["Only the current version of a file","Changes to files over time","Only who is currently logged in","Which files each user has open right now"], correct:1, exp:"VCS tracks the full history of changes, not just the current snapshot."},
      {q:"In a distributed VCS like Git, each developer has...", opts:["No local history at all","A full local copy of the entire project history","Access only through a single central server","Read-only access to history"], correct:1, exp:"Distributed VCS gives every clone the complete history."},
      {q:"Why is 'just a backup' an incomplete description of version control?", opts:["It also compiles the code and tests it before each file is stored","It also handles history, merging and teamwork","Backups are unrelated to version control","Version control never stores old versions"], correct:1, exp:"Version control is a full collaboration and history system, well beyond simple backup."}
    ]
  },
  {
    id:"c2", num:2, title:"Why Git Exists", eyebrow:"Sector: Version Control Foundations",
    badge:"Git Historian",
    story:"The Handler: <b>\u201cLinus Torvalds built Git out of frustration with existing tools. Learn why it won.\u201d</b>",
    objectives:["Explain the problems Git was designed to solve","Understand Git's speed and distributed advantages","Recognize Git as the modern industry standard"],
    explainHTML:`
      <p>Git was created in 2005 to solve real pain points of earlier version control systems: slow performance at scale, poor branching/merging support, and a single point of failure. Git makes branching and merging fast and cheap, and every clone is a full backup of the project's history.</p>`,
    tip:"Cheap branching is Git's superpower — creating a branch takes a fraction of a second and encourages experimentation.",
    mistake:"Assuming branching in Git is expensive or risky, and therefore avoiding it — this defeats one of Git's biggest advantages.",
    example:"A QA engineer can create a throwaway branch just to try reproducing a bug, then delete it with zero risk to the main codebase.",
    activity:{ type:"flashcards", instructions:"Flip each card to see one of Git's key design advantages.",
      cards:[
        {front:"Distributed", back:"Every clone contains the full project history, not just a working copy."},
        {front:"Fast branching", back:"Creating and switching branches takes a fraction of a second."},
        {front:"Data integrity", back:"Every change is checksummed (SHA), making silent corruption virtually impossible."},
        {front:"Free & open source", back:"Anyone can use Git without cost, and it's supported industry-wide."}
      ]},
    quiz:[
      {q:"Git was created to solve problems including...", opts:["The lack of any free tool for storing earlier versions of a file","Slow work and weak branching in older systems","Too many developers using version control","Excessive documentation"], correct:1, exp:"Git addressed real limitations of earlier centralized systems."},
      {q:"Why is branching considered 'cheap' in Git?", opts:["It requires a paid upgrade","Creating and switching branches is extremely fast and low-risk","Branches can only be created once per project","Branching deletes prior history"], correct:1, exp:"Fast, low-risk branching is one of Git's defining advantages."},
      {q:"Since every Git clone contains full history, this means...", opts:["Only the original server has real history","Every clone effectively acts as a full backup of the project's history","Clones never contain any history","History is deleted after cloning"], correct:1, exp:"Distributed clones each carry the complete history."}
    ]
  },
  {
    id:"c3", num:3, title:"Installing &amp; Configuring Git", eyebrow:"Sector: Setup",
    badge:"Configured Operative",
    story:"The Handler: <b>\u201cBefore typing a single real command, Git needs to know who you are.\u201d</b>",
    objectives:["Understand the purpose of git config","Set user.name and user.email","Understand global vs local config scope"],
    explainHTML:`
      <p>Before committing, Git needs identity info attached to every commit: <code>git config --global user.name "Your Name"</code> and <code>git config --global user.email "you@example.com"</code>. The <code>--global</code> flag applies the setting to every repository on your machine; omitting it applies only to the current repository.</p>`,
    tip:"Use the same email as your GitHub account so your commits are properly linked to your profile.",
    mistake:"Committing without configuring identity first, resulting in commits attributed to a generic or missing author.",
    example:"A new QA engineer's first two commands on a fresh machine are always the two config commands, before touching any repository.",
    activity:{ type:"terminal", instructions:"Type the exact Git commands to configure your identity.",
      steps:[
        {instruction:'Set your Git username to "Layla Haddad".', accept:['git config --global user.name "Layla Haddad"',"git config --global user.name 'Layla Haddad'"], output:["(username configured)"], hint:'Format: git config --global user.name "Your Name"'},
        {instruction:'Set your Git email to "layla@nimbuscart.com".', accept:['git config --global user.email "layla@nimbuscart.com"',"git config --global user.email 'layla@nimbuscart.com'"], output:["(email configured)"], hint:'Format: git config --global user.email "you@example.com"'}
      ]},
    quiz:[
      {q:"Why does Git need user.name and user.email configured?", opts:["It doesn't — this step is optional and never used","This identity info is attached to every commit you make","It's only needed for cloning","It replaces the need for a GitHub account"], correct:1, exp:"Commit authorship is based on this configured identity."},
      {q:"The --global flag in git config means...", opts:["The setting applies only to the current repository","The setting applies to every repository on your machine","The setting is sent to GitHub immediately","The setting is temporary"], correct:1, exp:"--global sets machine-wide defaults, not just one repo."},
      {q:"What happens if you commit without configuring identity first?", opts:["Git refuses to let you commit at all, always","Commits may be attributed to a generic or missing author","Nothing — identity is never recorded","The repository is deleted"], correct:1, exp:"Commits still happen but with unclear or default authorship."}
    ]
  },
  {
    id:"c4", num:4, title:"Repositories &amp; Git Init", eyebrow:"Sector: Setup",
    badge:"Repository Founder",
    story:"The Handler: <b>\u201cA repository is where Git actually tracks your project. Let's create one.\u201d</b>",
    objectives:["Define what a repository is","Understand git init","Recognize the hidden .git folder"],
    explainHTML:`
      <p>A <strong>repository</strong> (repo) is a project folder Git is tracking. Running <code>git init</code> inside a folder creates a hidden <code>.git</code> subfolder, where Git stores the entire history and configuration for that project.</p>`,
    tip:"You only run git init once per project — after that, Git is already tracking the folder.",
    mistake:"Running git init inside an already-cloned repository, accidentally creating a nested, confusing second .git folder.",
    example:"A brand-new NimbusCart microservice starts life as an empty folder; git init turns it into a tracked repository ready for its first commit.",
    activity:{ type:"terminal", instructions:"Type the exact command to initialize a new repository.",
      steps:[{instruction:"Initialize a new Git repository in the current folder.", accept:["git init"], output:["Initialized empty Git repository in /nimbuscart-service/.git/"], hint:"Just: git init"}]},
    quiz:[
      {q:"Running git init creates...", opts:["A first commit that contains every file in the current folder","A hidden .git folder that holds the history","A backup on GitHub automatically","A new branch called 'init'"], correct:1, exp:"The hidden .git folder is where all tracking data actually lives."},
      {q:"How many times should you typically run git init per project?", opts:["Once, at the very start","Every single day","Before every commit","Never — it's automatic"], correct:0, exp:"Once is enough — after that the folder is already tracked."},
      {q:"A risk of running git init inside an already-cloned repository is...", opts:["No risk at all","Accidentally creating a confusing nested second .git folder","Automatically deleting the existing history","Disconnecting from the remote permanently"], correct:1, exp:"This creates a messy, unintended nested repository structure."}
    ]
  },
  {
    id:"c5", num:5, title:"Git Clone", eyebrow:"Sector: Setup",
    badge:"Clone Operative",
    story:"The Handler: <b>\u201cYou won't usually start from scratch. You'll clone an existing project.\u201d</b>",
    objectives:["Understand git clone","Know that cloning includes full history, not just current files","Recognize 'origin' as the default remote name"],
    explainHTML:`
      <p><code>git clone &lt;url&gt;</code> downloads a full copy of a repository, including its entire commit history, into a new local folder. The remote it was cloned from is automatically named <strong>origin</strong>.</p>`,
    tip:"Cloning gives you the whole history immediately — you don't need a separate step to 'download the past.'",
    mistake:"Assuming a clone only gives you the current files, not realizing the full commit history comes along with it.",
    example:"Cloning NimbusCart's repository gives a new QA engineer instant access to every commit ever made to the project, not just today's snapshot.",
    activity:{ type:"terminal", instructions:"Type the exact command to clone the repository.",
      steps:[{instruction:"Clone the NimbusCart web repository.", accept:["git clone https://github.com/nimbuscart/web.git","git clone https://github.com/nimbuscart/web"], output:["Cloning into 'web'...","remote: Enumerating objects: 3214, done.","remote: Total 3214 (delta 812), reused 3201 (delta 812)","Receiving objects: 100% (3214/3214), done.","Resolving deltas: 100% (812/812), done."], hint:"Format: git clone <repository-url>"}]},
    quiz:[
      {q:"git clone downloads...", opts:["Only the current files, no history","The repository with its full history","Only the .gitignore file","The latest version of the default branch as a zip file"], correct:1, exp:"Cloning brings the complete history along with the current files."},
      {q:"What is the default name given to the remote you cloned from?", opts:["source","main","origin","master"], correct:2, exp:"'origin' is the conventional default remote name after cloning."},
      {q:"After cloning, a new QA engineer can immediately see...", opts:["Only today's code, with no history","The entire commit history of the project","Nothing until they push their own commits","Only branches they personally created"], correct:1, exp:"The full history arrives with the clone."}
    ]
  },
  {
    id:"c6", num:6, title:"Git Status &amp; Staging Changes", eyebrow:"Sector: Core Workflow",
    badge:"Staging Specialist",
    story:"The Handler: <b>\u201cBefore you commit anything, you need to see what's actually changed, and choose what goes in.\u201d</b>",
    objectives:["Use git status to see changed files","Use git add to stage changes","Understand .gitignore for excluding files"],
    explainHTML:`
      <p><code>git status</code> shows which files are modified, staged, or untracked. <code>git add &lt;file&gt;</code> moves a file into the staging area, marking it to be included in the next commit. A <strong>.gitignore</strong> file lists patterns (like <code>node_modules/</code> or <code>.env</code>) that Git should never track at all.</p>`,
    tip:"Run git status often — it's the safest way to always know exactly what Git is about to do next.",
    mistake:"Committing generated or sensitive files (like build output or credentials) because they were never added to .gitignore.",
    example:"NimbusCart's .gitignore excludes node_modules/ and .env, so those never accidentally get committed to the shared repository.",
    activity:{ type:"terminal", instructions:"Type the exact commands to check status and stage a change.",
      steps:[
        {instruction:"Check the status of the working directory.", accept:["git status"], output:["On branch main","Changes not staged for commit:","  modified:   src/checkout.js","Untracked files:","  test-notes.txt"], hint:"Just: git status"},
        {instruction:"Stage the modified file src/checkout.js.", accept:["git add src/checkout.js"], output:["(src/checkout.js staged for commit)"], hint:"Format: git add <filename>"}
      ]},
    quiz:[
      {q:"git status shows...", opts:["Only committed files","Which files are modified, staged, or untracked","Only the remote repository's state","The full commit history"], correct:1, exp:"Status reports the current working directory and staging state."},
      {q:"git add does what?", opts:["Permanently saves a commit","Stages a change for the next commit","Creates a new file and starts tracking it in the remote","Pushes changes to the remote"], correct:1, exp:"Adding stages a file; committing is a separate, later step."},
      {q:".gitignore is used to...", opts:["Delete files from the repository","List files that Git should not track","Force-commit every file","List files that only the repository owner is allowed to change"], correct:1, exp:".gitignore prevents specified files/patterns from ever being tracked."}
    ]
  },
  {
    id:"c7", num:7, title:"Git Commit &amp; Commit Messages", eyebrow:"Sector: Core Workflow",
    badge:"Checkpoint Recorder",
    story:"The Handler: <b>\u201cStaging isn't permanent. A commit is a real, saved checkpoint in history.\u201d</b>",
    objectives:["Use git commit to save a checkpoint","Write clear, professional commit messages","Understand what makes a commit message useful later"],
    explainHTML:`
      <p><code>git commit -m "message"</code> saves the staged changes as a permanent point in history. A good commit message is short, specific, and explains what changed and why — future developers (including you) will read it during debugging months later.</p>`,
    tip:"Write commit messages in the imperative mood, like an instruction: 'Fix checkout total rounding,' not 'Fixed' or 'Fixes.'",
    mistake:"Writing vague commit messages like 'update' or 'fix stuff,' which are useless when searching history later for what actually changed.",
    example:"'Fix discount code validation to reject expired codes' is far more useful in history than 'bug fix.'",
    activity:{ type:"terminal", instructions:"Type the exact command to commit the staged changes.",
      steps:[{instruction:'Commit the staged changes with the message "Fix checkout total rounding error".', accept:['git commit -m "Fix checkout total rounding error"',"git commit -m 'Fix checkout total rounding error'"], output:["[main 4f2a1c9] Fix checkout total rounding error"," 1 file changed, 3 insertions(+), 1 deletion(-)"], hint:'Format: git commit -m "your message"'}]},
    quiz:[
      {q:"git commit -m saves...", opts:["A temporary draft only","The staged changes, as a point in history","Only unstaged changes","Every changed file in the folder, whether it is staged or not"], correct:1, exp:"A commit is a real, permanent checkpoint of the staged changes."},
      {q:"A good commit message should be...", opts:["Vague, like 'update'","Short, specific, and explain what changed and why","As long as possible, covering everything ever changed","Left blank when in a hurry"], correct:1, exp:"Clear, specific messages are what make history genuinely useful later."},
      {q:"Why avoid vague commit messages like 'fix stuff'?", opts:["They're actually preferred by most teams","They're useless when searching history later for what actually changed","Git rejects vague messages automatically","They take longer to type"], correct:1, exp:"Vague messages provide no real information when reviewing history."}
    ]
  },
  {
    id:"c8", num:8, title:"Git Log &amp; Git Diff", eyebrow:"Sector: Inspecting History",
    badge:"History Investigator",
    story:"The Handler: <b>\u201cHistory is only useful if you can actually read it. Learn to look back.\u201d</b>",
    objectives:["Use git log to view commit history","Use git diff to see exact line-by-line changes","Connect these to debugging and code review"],
    explainHTML:`
      <p><code>git log</code> shows the commit history — author, date, message, and commit hash. <code>git diff</code> shows the exact line-by-line differences between versions, which is essential during code review and when investigating when a bug was introduced.</p>`,
    tip:"git log --oneline gives a compact, easy-to-scan view of history when you don't need full detail.",
    mistake:"Skipping git diff before committing, and accidentally committing debug code or an unintended change along with the real fix.",
    example:"git diff before committing reveals a stray console.log() a developer forgot to remove — caught before it ever reaches the shared history.",
    activity:{ type:"terminal", instructions:"Type the exact commands to inspect history and changes.",
      steps:[
        {instruction:"View the commit history.", accept:["git log"], output:["commit 4f2a1c9d8e...","Author: Layla Haddad","Date:   Mon Jul 20","","    Fix checkout total rounding error"], hint:"Just: git log"},
        {instruction:"See the exact line changes in the working directory.", accept:["git diff"], output:["diff --git a/src/checkout.js b/src/checkout.js","-  const total = Math.floor(subtotal);","+  const total = Math.round(subtotal);"], hint:"Just: git diff"}
      ]},
    quiz:[
      {q:"git log displays...", opts:["Only the current file contents","The commit history — author, date, message, and hash","Only unstaged changes","The remote repository's URL"], correct:1, exp:"Log shows the full recorded commit history."},
      {q:"git diff is most useful for...", opts:["Deleting old commits","Seeing exactly which lines changed","Seeing who changed each file during the last month","Configuring identity"], correct:1, exp:"Diff shows precisely what changed, line by line."},
      {q:"Why check git diff before committing?", opts:["It's not useful before committing","It can reveal leftover debug code", "It automatically writes your commit message","It fixes spacing and formatting in the files you changed"], correct:1, exp:"A pre-commit diff review catches mistakes before they enter history."}
    ]
  },
  {
    id:"c9", num:9, title:"Branches", eyebrow:"Sector: Branching",
    badge:"Branch Strategist",
    story:"The Handler: <b>\u201cTime for Git's real superpower. Learn to work in parallel without breaking anything.\u201d</b>",
    objectives:["Define what a branch is","Understand main/master as the default branch","Recognize branches as safe, isolated workspaces"],
    explainHTML:`
      <p>A <strong>branch</strong> is an independent line of development, letting you work on something (a feature, a fix, a test) without touching the main codebase until you're ready. The default branch (commonly <strong>main</strong>) usually represents the stable, working version of the project.</p>`,
    tip:"Create a new branch for almost anything — features, bug investigations, even quick experiments. Branches are cheap and disposable.",
    mistake:"Making changes directly on 'main' instead of a dedicated branch, risking instability in the codebase everyone relies on.",
    example:"A QA engineer creates a 'bugfix/checkout-rounding' branch to investigate a defect, keeping 'main' completely untouched during the investigation.",
    activity:{ type:"diagram", instructions:"Click through each stage of working with a branch.",
      nodes:[
        {label:"main branch", detail:"The stable, default line of development most teams treat as production-ready."},
        {label:"Create a branch", detail:"A new branch starts as an exact copy of main at that point in time."},
        {label:"Work in isolation", detail:"Commits on the new branch don't affect main at all until merged."},
        {label:"Ready to merge", detail:"Once the work is tested and reviewed, it can be merged back into main."}
      ]},
    quiz:[
      {q:"A branch in Git is...", opts:["A permanent copy of the entire repository forever","An independent line of development that doesn't affect main until merged","A synonym for a commit","Only usable by the repository owner"], correct:1, exp:"Branches isolate work until it's deliberately merged."},
      {q:"The 'main' branch typically represents...", opts:["A random, disposable branch","The stable, working version of the project","A branch that gets deleted every week","A backup of GitHub itself"], correct:1, exp:"main is conventionally the stable, production-ready line."},
      {q:"Why is making changes directly on main risky?", opts:["It isn't risky at all","It can destabilize the codebase everyone else relies on","main branches can't accept commits","It automatically deletes history"], correct:1, exp:"Direct changes to main bypass the isolation branches are meant to provide."}
    ]
  },
  {
    id:"c10", num:10, title:"Checkout &amp; Switch", eyebrow:"Sector: Branching",
    badge:"Branch Navigator",
    story:"The Handler: <b>\u201cCreating a branch is only half the job. Now move onto it.\u201d</b>",
    objectives:["Use git switch (or checkout) to move between branches","Create and switch to a new branch in one command","Understand the working directory changes to match the branch"],
    explainHTML:`
      <p><code>git switch &lt;branch&gt;</code> moves you onto an existing branch. <code>git switch -c &lt;branch&gt;</code> creates a new branch and switches to it in one step (the older equivalent is <code>git checkout -b &lt;branch&gt;</code>). Your working files actually change to match whichever branch you're on.</p>`,
    tip:"git switch is the newer, clearer command for changing branches — git checkout still works but does several different jobs at once, which can be confusing.",
    mistake:"Forgetting which branch you're currently on and committing important work to the wrong one.",
    example:"Before testing a specific bug fix, a QA engineer runs git switch bugfix/checkout-rounding to make sure they're testing the right code.",
    activity:{ type:"terminal", instructions:"Type the exact command to create and switch to a new branch.",
      steps:[{instruction:"Create and switch to a new branch called 'qa/checkout-tests'.", accept:["git switch -c qa/checkout-tests","git checkout -b qa/checkout-tests"], output:["Switched to a new branch 'qa/checkout-tests'"], hint:"Format: git switch -c <branch-name>"}]},
    quiz:[
      {q:"git switch -c <branch> does what?", opts:["Copies the current branch to the remote under a new name","Creates a branch and switches to it","Only switches, never creates","Merges two branches"], correct:1, exp:"The -c flag creates the branch as part of switching to it."},
      {q:"When you switch branches, your working files...", opts:["Stay exactly the same regardless of branch","Change to match whichever branch you're now on","Are deleted entirely","Are uploaded to the remote automatically"], correct:1, exp:"The working directory reflects the currently checked-out branch."},
      {q:"A risk of losing track of your current branch is...", opts:["No risk at all","Accidentally committing important work to the wrong branch","Git prevents this automatically, always","Branches merge themselves automatically"], correct:1, exp:"Being on the wrong branch can lead to misplaced commits."}
    ]
  },
  {
    id:"c11", num:11, title:"Merge", eyebrow:"Sector: Branching",
    badge:"Merge Operative",
    story:"The Handler: <b>\u201cWork is done on the branch. Time to bring it back into main.\u201d</b>",
    objectives:["Use git merge to combine branches","Understand fast-forward vs three-way merges conceptually","Know merging requires being on the target branch first"],
    explainHTML:`
      <p><code>git merge &lt;branch&gt;</code> combines the changes from another branch into your current branch. If main hasn't changed since the branch was created, Git can do a simple <strong>fast-forward</strong> merge; otherwise it creates a new merge commit combining both histories.</p>`,
    tip:"Always switch to the branch you want to merge INTO first (usually main), then run git merge <other-branch> — not the other way around.",
    mistake:"Running git merge from the wrong branch, accidentally merging main's changes into a feature branch instead of the intended direction.",
    example:"After testing passes on 'qa/checkout-tests', the team switches to main and runs git merge qa/checkout-tests to bring the verified work in.",
    activity:{ type:"terminal", instructions:"Type the exact command to merge the branch into main.",
      steps:[{instruction:"You are on main. Merge the branch 'qa/checkout-tests' into it.", accept:["git merge qa/checkout-tests"], output:["Updating 4f2a1c9..7b3e0d2","Fast-forward"," src/checkout.js | 4 ++--"], hint:"Format: git merge <branch-name>"}]},
    quiz:[
      {q:"git merge <branch> does what?", opts:["Deletes the given branch","Brings that branch's changes into yours","Renames your current branch","Sends your branch's changes into the branch that you name"], correct:1, exp:"Merge brings another branch's history into your current one."},
      {q:"A 'fast-forward' merge happens when...", opts:["Main has changed heavily since the branch was created","Main hasn't changed since the branch was created, so Git can simply move the pointer forward","Two branches conflict","You use the --force flag"], correct:1, exp:"Fast-forward is possible when there's no divergent history to reconcile."},
      {q:"Before merging, you should first...", opts:["Delete the branch you're merging","Switch to the branch you want to merge INTO", "Push to origin","Rename the target branch"], correct:1, exp:"Merging happens from the target branch, merging the other branch INTO it."}
    ]
  },
  {
    id:"c12", num:12, title:"Merge Conflicts", eyebrow:"Sector: Branching",
    badge:"Conflict Resolver",
    story:"The Handler: <b>\u201cSometimes two branches change the exact same lines. Git can't guess which one you want.\u201d</b>",
    objectives:["Understand why merge conflicts happen","Read Git's conflict markers","Resolve a conflict correctly and complete the merge"],
    explainHTML:`
      <p>A <strong>merge conflict</strong> happens when two branches change the same lines of the same file differently, and Git can't automatically decide which version to keep. Git marks the conflicting section directly in the file with special markers showing both versions, and a human must choose (or combine) the correct result, then commit.</p>`,
    tip:"Talk to whoever wrote the other conflicting change before resolving — they often have context you don't.",
    mistake:"Blindly keeping 'your' version of a conflict without actually reading what the other branch changed, silently discarding someone else's real work.",
    example:"Two developers both changed the shipping fee calculation on the same line — Git flags the conflict, and a quick conversation resolves which formula is actually correct.",
    activity:{ type:"decision", instructions:"Decide how to correctly resolve this merge conflict.",
      scenario:"Both your branch and main changed the same line in checkout.js. Your branch sets the tax rate to 8%, based on old requirements. Main's version sets it to 8.5%, matching a requirement update merged last week. How should you resolve this conflict?",
      options:[
        {label:"Keep your version (8%) since it's the branch you were working on", correct:false, feedback:"Incorrect — keeping your version blindly discards a legitimate, more recent requirement update."},
        {label:"Keep main's version (8.5%) since it reflects the more recent, correct requirement", correct:true, feedback:"Correct — resolving a conflict means understanding which change is actually correct, not just picking a side by default."},
        {label:"Keep both lines in the file so nothing is lost", correct:false, feedback:"Incorrect — that would leave the file with contradictory, broken logic; a conflict needs a single correct resolution."}
      ]},
    quiz:[
      {q:"A merge conflict happens when...", opts:["Two branches change the same lines differently","Two people push to different branches at the same moment","A commit message is missing","A repository is cloned twice"], correct:0, exp:"Conflicts arise from overlapping, incompatible changes to the same lines."},
      {q:"Who resolves a merge conflict?", opts:["Git resolves it automatically, always","A human must review and choose (or combine) the correct result","Only the Scrum Master","The conflict resolves itself over time"], correct:1, exp:"Conflicts require human judgment to resolve correctly."},
      {q:"Why talk to the other change's author when resolving a conflict?", opts:["They are the only person with permission to complete the merge","They know why their change was made","It's required by Git itself","It slows down the resolution unnecessarily"], correct:1, exp:"Context from the other author often clarifies the correct resolution."}
    ]
  },
  {
    id:"c13", num:13, title:"Remote Repositories", eyebrow:"Sector: Collaboration",
    badge:"Remote Liaison",
    story:"The Handler: <b>\u201cYour local repo is only half the picture. Learn where it connects to.\u201d</b>",
    objectives:["Define a remote repository","Understand 'origin' as the default remote name","Distinguish local vs remote history"],
    explainHTML:`
      <p>A <strong>remote</strong> is a version of your repository hosted elsewhere (like on GitHub), which your local repository can send changes to and receive changes from. 'origin' is simply the conventional default name for the remote you cloned from — it's just a label, not a special technical requirement.</p>`,
    tip:"Run git remote -v anytime to double check exactly which remote URL your local repo is connected to.",
    mistake:"Assuming local commits are automatically visible to teammates — they only become visible once pushed to a shared remote.",
    example:"A QA engineer commits several local fixes but forgets to push — the rest of the team can't see any of that work until it's pushed to origin.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"Remote", def:"A version of the repository hosted elsewhere, like on GitHub"},
        {term:"Origin", def:"The conventional default name for the remote you cloned from"},
        {term:"Local repository", def:"The copy of the repository on your own machine"},
        {term:"Local commit", def:"A saved checkpoint that exists only on your machine until pushed"}
      ]},
    quiz:[
      {q:"A 'remote' in Git refers to...", opts:["A branch that only the repository owner can push changes to","A copy of the repository hosted elsewhere","A type of commit","A merge conflict"], correct:1, exp:"Remotes are hosted versions of the repository your local copy connects to."},
      {q:"'origin' is...", opts:["A required, hardcoded technical name","The conventional default name for the remote you cloned from","Only used for the main branch","A synonym for 'main'"], correct:1, exp:"It's just a naming convention, not a special requirement."},
      {q:"Are local commits automatically visible to teammates?", opts:["Yes, always, instantly","No, not until they are pushed","Only if using GitHub Desktop","Yes, as soon as a teammate runs git status"], correct:1, exp:"Local commits stay local until explicitly pushed."}
    ]
  },
  {
    id:"c14", num:14, title:"Git Push, Pull &amp; Fetch", eyebrow:"Sector: Collaboration",
    badge:"Sync Specialist",
    story:"The Handler: <b>\u201cThree commands move work between local and remote. Learn exactly what each one really does.\u201d</b>",
    objectives:["Use git push to send commits to a remote","Use git fetch to download remote changes without merging","Use git pull to fetch and merge in one step"],
    explainHTML:`
      <p><code>git push &lt;remote&gt; &lt;branch&gt;</code> uploads your local commits to the remote. <code>git fetch</code> downloads new remote commits without touching your working files. <code>git pull</code> does a fetch AND an automatic merge in one step — convenient, but it means changes land in your working directory immediately.</p>`,
    tip:"Use git fetch first if you want to review incoming changes before merging them — git pull merges immediately, with no pause to inspect first.",
    mistake:"Running git pull without committing or stashing your own local changes first, risking confusing conflicts with incoming work.",
    example:"A cautious QA engineer runs git fetch, reviews the incoming changes with git diff, and only then runs git merge — effectively doing a pull in two safer, inspectable steps.",
    activity:{ type:"terminal", instructions:"Type the exact commands to push, fetch, and pull.",
      steps:[
        {instruction:"Push your local commits on the current branch to origin.", accept:["git push origin qa/checkout-tests","git push"], output:["Enumerating objects: 5, done.","To github.com:nimbuscart/web.git"," 4f2a1c9..7b3e0d2  qa/checkout-tests -> qa/checkout-tests"], hint:"Format: git push origin <branch-name>"},
        {instruction:"Fetch new commits from origin without merging them yet.", accept:["git fetch","git fetch origin"], output:["remote: Enumerating objects: 12, done.","From github.com:nimbuscart/web"," * branch            main       -> FETCH_HEAD"], hint:"Just: git fetch"},
        {instruction:"Pull the latest changes on main, fetching and merging in one step.", accept:["git pull","git pull origin main"], output:["Updating 7b3e0d2..9a1f44e","Fast-forward"," src/cart.js | 12 ++++++++----"], hint:"Format: git pull (or git pull origin <branch-name>)"}
      ]},
    quiz:[
      {q:"git push does what?", opts:["Downloads remote changes","Uploads your local commits to the remote","Deletes local commits","Creates a Pull Request automatically"], correct:1, exp:"Push sends your local history to the remote repository."},
      {q:"The key difference between git fetch and git pull is...", opts:["They are identical","Fetch downloads without merging; pull fetches AND merges automatically","Fetch merges automatically; pull does not","Pull only works on main"], correct:1, exp:"Fetch is the safer, inspectable two-step alternative to pull's one-step convenience."},
      {q:"Why might a cautious engineer prefer fetch over pull?", opts:["Fetch is always faster","Fetch lets you review incoming changes before merging them","Pull is deprecated","Fetch automatically resolves conflicts"], correct:1, exp:"Fetch adds a pause to inspect changes before they're merged in."}
    ]
  },
  {
    id:"c15", num:15, title:"GitHub &amp; Pull Requests", eyebrow:"Sector: GitHub",
    badge:"GitHub Initiate",
    story:"The Handler: <b>\u201cGit is the engine. GitHub is where teams actually collaborate around it.\u201d</b>",
    objectives:["Understand GitHub as a hosting/collaboration platform built around Git","Define a Pull Request (PR)","Understand a PR as a proposal to merge, with room for discussion first"],
    explainHTML:`
      <p><strong>GitHub</strong> hosts remote repositories and adds collaboration features on top of plain Git: Pull Requests, Issues, code review tools, and more. A <strong>Pull Request</strong> proposes merging one branch into another, and gives the team a place to discuss, comment, and review the actual code changes before anything gets merged.</p>`,
    tip:"Open a Pull Request as soon as your branch is ready for feedback, even before it's perfectly finished — early PRs invite earlier, more useful feedback.",
    mistake:"Merging directly to main without ever opening a Pull Request, skipping the team's chance to review and catch problems first.",
    example:"A completed 'qa/checkout-tests' branch gets opened as a Pull Request into main, where a teammate reviews the diff before it's approved and merged.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"GitHub", def:"A platform that hosts Git repositories and adds team collaboration tools"},
        {term:"Pull Request", def:"A proposal to merge one branch into another, open for review and discussion"},
        {term:"Repository (on GitHub)", def:"A hosted, shared version of a Git project"},
        {term:"Fork", def:"A personal copy of someone else's repository on GitHub"}
      ]},
    quiz:[
      {q:"GitHub adds which capability on top of plain Git?", opts:["Nothing — it's identical to Git","Hosting plus collaboration tools like Pull Requests and Issues","A replacement for the command line entirely","Automatic bug fixing"], correct:1, exp:"GitHub hosts repos and adds collaboration features beyond core Git."},
      {q:"A Pull Request is best described as...", opts:["An automatic merge with no review","A proposal to merge a branch, open for review", "A type of commit message","A request for write access to somebody else's repository"], correct:1, exp:"PRs are proposals for review, not automatic merges."},
      {q:"Why open a PR before a branch is perfectly finished?", opts:["It's against best practice to do so","Early PRs invite earlier, more useful feedback","PRs must always be complete before opening","It's required by Git itself"], correct:1, exp:"Early visibility often catches issues sooner."}
    ]
  },
  {
    id:"c16", num:16, title:"Code Review Basics", eyebrow:"Sector: GitHub",
    badge:"Review Specialist",
    story:"The Handler: <b>\u201cA Pull Request just sits there until someone actually reviews it well. Your turn.\u201d</b>",
    objectives:["Review a Pull Request's diff critically","Identify unclear, risky, or untested changes","Give constructive, specific review feedback"],
    explainHTML:`
      <p>Reviewing a PR means reading the actual diff (the exact lines changed), not just the description. Good reviewers look for: is the change correct, is it tested, is it clear, and does it introduce any obvious risk? Feedback should be specific and constructive, pointing at exact lines.</p>`,
    tip:"If a PR changes core logic (like a price calculation) with zero tests included, that's worth flagging in review, even if the code looks correct at a glance.",
    mistake:"Approving a Pull Request after only reading the title and description, without actually reading the code diff itself.",
    example:"A reviewer flags a PR line where a discount calculation was changed with no accompanying test — a good, specific, actionable review comment.",
    activity:{ type:"reqreview", instructions:"Click the parts of this PR that are actually red flags worth raising in review.",
      segments:[
        {text:"PR: 'Fix discount calculation for bulk orders.' ", flag:false, static:true},
        {text:"The diff changes the discount formula but includes no new test cases", flag:true},
        {text:". The description says 'should work now' ", flag:false, static:true},
        {text:"with no explanation of what was actually wrong or how it was verified", flag:true},
        {text:".", flag:false, static:true}
      ]},
    quiz:[
      {q:"Reviewing a PR properly means reading...", opts:["The results of the automated checks and the linked ticket","Only the description","The actual changes in the code","Nothing — approval is automatic"], correct:2, exp:"The real diff is where the actual changes and risks live."},
      {q:"A PR changing core pricing logic with zero tests is...", opts:["Never worth flagging","Worth questioning in the review","Automatically rejected by GitHub","Fine to approve when the author has tested it locally"], correct:1, exp:"Missing test coverage on risky logic is a legitimate review concern."},
      {q:"Good review feedback should be...", opts:["Vague and general","Specific and constructive, pointing at exact lines","Limited to approval or rejection with no comments","Only about formatting"], correct:1, exp:"Specific, actionable feedback is what makes review genuinely useful."}
    ]
  },
  {
    id:"c17", num:17, title:"GitHub Issues", eyebrow:"Sector: GitHub",
    badge:"Issue Tracker",
    story:"The Handler: <b>\u201cFound a bug outside of a specific PR? This is where it lives.\u201d</b>",
    objectives:["Understand GitHub Issues as a place to track bugs, tasks, and discussions","Write a clear, actionable issue","Link an issue to the commit or PR that resolves it"],
    explainHTML:`
      <p>A <strong>GitHub Issue</strong> tracks a bug, task, or discussion point, similar to a Jira ticket. Issues can be linked to Pull Requests and commits — writing a phrase like 'Fixes #42' in a commit message or PR description automatically links to (and can auto-close) Issue #42 once merged.</p>`,
    tip:"A well-written Issue includes the same core information as a good bug report: what happened, expected vs actual, and steps to reproduce.",
    mistake:"Reporting a bug only in a chat message instead of a tracked GitHub Issue, where it's easy to lose track of and impossible to link to the fix.",
    example:"A commit message reading 'Fix expired card validation, Fixes #58' automatically closes Issue #58 the moment it's merged into main.",
    activity:{ type:"fillblank", instructions:"Complete this commit message so it correctly links to and closes the related GitHub Issue.",
      bank:["Fixes","Removes","Ignores"],
      sentence:["Fix expired card validation,","BLANK1","#58."],
      answers:{BLANK1:"Fixes"}},
    quiz:[
      {q:"A GitHub Issue is most similar to...", opts:["A commit message","A Jira ticket","A comment inside the source code","A .gitignore entry"], correct:1, exp:"Issues serve the same tracking purpose as tickets in tools like Jira."},
      {q:"Writing 'Fixes #58' in a commit message does what?", opts:["Nothing — it's just a comment","Links to, and can auto-close, Issue #58 once merged","Deletes Issue #58","Creates a new branch called 58"], correct:1, exp:"This linking syntax connects and can automatically close the referenced Issue."},
      {q:"A well-written Issue should include...", opts:["Nothing specific — any text is fine","What happened, expected vs actual, and steps to reproduce","Only a title, never details","A screenshot only, no text"], correct:1, exp:"Good Issues follow the same core structure as a solid bug report."}
    ]
  },
  {
    id:"c18", num:18, title:"Git Flow vs GitHub Flow", eyebrow:"Sector: Branching Strategy",
    badge:"Workflow Strategist",
    story:"The Handler: <b>\u201cTwo popular ways teams organize their branches. Learn to recognize each.\u201d</b>",
    objectives:["Understand Git Flow's structured, multi-branch model","Understand GitHub Flow's simpler, continuous model","Recognize which fits which kind of team"],
    explainHTML:`
      <p><strong>Git Flow</strong> uses several long-lived branches (main, develop, feature/*, release/*, hotfix/*) suited to scheduled release cycles. <strong>GitHub Flow</strong> is simpler: branch off main, open a PR, review, merge, deploy — suited to teams that release continuously.</p>`,
    tip:"Match the branching model to how often the team actually ships — scheduled releases lean Git Flow, continuous deployment leans GitHub Flow.",
    mistake:"Adopting Git Flow's full complexity for a small team that actually deploys multiple times a day, adding unnecessary process overhead.",
    example:"NimbusCart's web team ships several times a day, so they use GitHub Flow; a partner team shipping a quarterly enterprise release uses full Git Flow.",
    activity:{ type:"cards", instructions:"Tag each statement as describing Git Flow or GitHub Flow, then check your work.", tags:["Git Flow","GitHub Flow"],
      items:[
        {label:"Uses long-lived develop, release, and hotfix branches", answer:"s1"},
        {label:"Branch off main, open a PR, merge, deploy", answer:"s2"},
        {label:"Suited to scheduled, versioned release cycles", answer:"s1"},
        {label:"Suited to frequent, continuous deployment", answer:"s2"}
      ]},
    quiz:[
      {q:"Git Flow is generally best suited to...", opts:["Continuous, multiple-times-a-day deployment","Scheduled, versioned release cycles","Teams with a single developer","Projects with no branches at all"], correct:1, exp:"Git Flow's structure fits scheduled release cadences well."},
      {q:"GitHub Flow's core loop is...", opts:["develop -> release -> hotfix","Branch off main, open a PR, review, merge, deploy","Never branching at all","Only using tags, no branches"], correct:1, exp:"GitHub Flow is a simple, continuous branch-PR-merge-deploy loop."},
      {q:"Why might Git Flow be overkill for a team deploying multiple times a day?", opts:["It needs a separate repository for every environment that is deployed","Long-lived branches slow down frequent releases","GitHub Flow doesn't actually exist","Git Flow prevents deployment entirely"], correct:1, exp:"Matching process weight to actual release cadence avoids unnecessary overhead."}
    ]
  },
  {
    id:"c19", num:19, title:"QA Workflow with Git", eyebrow:"Sector: QA Integration",
    badge:"Workflow Integrator",
    story:"The Handler: <b>\u201cPull every concept in this module together into how you'll actually use it, day to day.\u201d</b>",
    objectives:["Sequence a QA engineer's typical Git workflow","Connect Git skills to the Agile/Scrum workflow from the Agile module","Reinforce Git as a daily QA tool, not a one-time setup"],
    explainHTML:`
      <p>A typical QA day-to-day Git workflow: clone once, then repeatedly pull the latest main, create a testing branch for a specific story, pull/fetch to get a developer's latest fix, execute testing, review the related PR, report any issues found, and confirm once merged.</p>`,
    tip:"Treat 'pull the latest main' as a daily habit, not a one-time setup step — the codebase moves constantly in an active Sprint.",
    mistake:"Testing against a stale, out-of-date local branch, and reporting a 'bug' that was actually already fixed days ago.",
    example:"Before starting testing each morning, a QA engineer runs git pull on main to make sure they're testing the latest code, not yesterday's.",
    activity:{ type:"order", instructions:"Arrange this QA engineer's typical Git workflow in the correct order.",
      items:["Clone the repository (once)","Pull the latest main","Create a testing branch for the story","Fetch or pull the developer's latest fix","Execute testing","Review the related Pull Request","Report any issues found","Confirm once merged"]},
    quiz:[
      {q:"How often should a QA engineer pull the latest main during an active Sprint?", opts:["Once, ever","Regularly, as a daily habit, not a one-time setup step","Only at the very end of the Sprint","Never — cloning once is enough forever"], correct:1, exp:"The codebase moves constantly, so pulling should be a recurring habit."},
      {q:"Testing against a stale local branch risks...", opts:["Overwriting the fix for the bug when you pull the changes","Reporting a bug that is already fixed","Faster testing with no downsides","Automatically syncing with main"], correct:1, exp:"Stale code can lead to wasted, inaccurate bug reports."},
      {q:"Where does 'Review the related Pull Request' typically fall in this workflow?", opts:["Before cloning the repository","After executing testing, before reporting issues","It isn't part of the QA workflow","Only after the Sprint ends"], correct:1, exp:"PR review connects directly to the testing just performed."}
    ]
  },
  {
    id:"c20", num:20, title:"Mini Company Simulation", eyebrow:"Sector: Practice Run",
    badge:"Terminal Veteran",
    story:"The Handler: <b>\u201cOne more practice run, hands on the keyboard, before the real release. Show me you've got it.\u201d</b>",
    objectives:["Execute a realistic multi-step Git sequence end to end","Apply everything from this module without step-by-step hand-holding","Prepare for the Final Boss release simulation"],
    explainHTML:`
      <p>A realistic sequence: pull the latest main, create a branch for your testing task, make and stage a small test-notes change, commit it, and push the branch so the team can see your work.</p>`,
    tip:"If you ever forget the exact syntax mid-sequence, git status is always a safe, judgment-free way to re-orient yourself.",
    mistake:"Skipping git status checks along the way and losing track of exactly what state the repository is actually in.",
    example:"A QA engineer works through this exact sequence dozens of times a week, on real projects, without a second thought.",
    activity:{ type:"terminal", instructions:"Type the exact commands to complete this realistic sequence.",
      steps:[
        {instruction:"Pull the latest main.", accept:["git pull","git pull origin main"], output:["Already up to date."], hint:"Just: git pull"},
        {instruction:"Create and switch to a new branch called 'qa/release-9-3'.", accept:["git switch -c qa/release-9-3","git checkout -b qa/release-9-3"], output:["Switched to a new branch 'qa/release-9-3'"], hint:"Format: git switch -c <branch-name>"},
        {instruction:"Stage the file test-notes.md.", accept:["git add test-notes.md"], output:["(test-notes.md staged for commit)"], hint:"Format: git add <filename>"},
        {instruction:'Commit with the message "Add test notes for release 9.3".', accept:['git commit -m "Add test notes for release 9.3"',"git commit -m 'Add test notes for release 9.3'"], output:["[qa/release-9-3 1c4e9a0] Add test notes for release 9.3"," 1 file changed, 8 insertions(+)"], hint:'Format: git commit -m "your message"'},
        {instruction:"Push the branch to origin.", accept:["git push origin qa/release-9-3","git push"], output:["To github.com:nimbuscart/web.git"," * [new branch]      qa/release-9-3 -> qa/release-9-3"], hint:"Format: git push origin <branch-name>"}
      ]},
    quiz:[
      {q:"If you forget exact syntax mid-sequence, a safe judgment-free move is...", opts:["Deleting the repository and starting over","Running git status to re-orient yourself","Guessing randomly","Force-pushing immediately"], correct:1, exp:"git status is always safe to run and helps you understand the current state."},
      {q:"What's the risk of skipping git status checks along the way?", opts:["No risk at all","Losing track of exactly what state the repository is actually in","Automatically corrupting the repository","Deleting your commits"], correct:1, exp:"Regular status checks keep you oriented throughout a multi-step sequence."},
      {q:"You start work on Monday morning. What do you do before you change a file?", opts:["Push the files that you changed on Friday evening","Pull the latest changes","Delete the local copy and clone the repository again","Create a merge conflict on purpose to see who is active"], correct:1, exp:"Starting from the current state avoids conflicts and stops you from testing old code."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"terminal", label:"Stage 1 — Clone the Repository & Create a Testing Branch",
    intro:"Release 9.3 testing begins. Clone the repository, then create your testing branch.",
    cfg:{ steps:[
      {instruction:"Clone the NimbusCart web repository.", accept:["git clone https://github.com/nimbuscart/web.git","git clone https://github.com/nimbuscart/web"], output:["Cloning into 'web'...","Receiving objects: 100% (4102/4102), done."], hint:"Format: git clone <repository-url>"},
      {instruction:"Create and switch to a branch called 'qa/release-9-3'.", accept:["git switch -c qa/release-9-3","git checkout -b qa/release-9-3"], output:["Switched to a new branch 'qa/release-9-3'"], hint:"Format: git switch -c <branch-name>"}
    ]}},
  { key:"terminal", label:"Stage 2 — Pull the Latest Updates",
    intro:"A developer just pushed the final piece of this release. Pull the latest main before testing.",
    cfg:{ steps:[{instruction:"Pull the latest changes on main.", accept:["git pull","git pull origin main"], output:["Updating 9a1f44e..c88b201","Fast-forward"," src/payments.js | 22 +++++++++++++---------"], hint:"Just: git pull"}]}},
  { key:"decision", label:"Stage 3 — Execute Testing",
    intro:"While testing the release branch, you notice something worth a judgment call.",
    cfg:{ scenario:"Checkout completes successfully but the confirmation email is delayed by several minutes. Is this worth investigating further before release?",
      options:[
        {label:"No — as long as checkout itself completes, nothing else matters", correct:false, feedback:"Incorrect — a significantly delayed confirmation email is a real, customer-visible issue worth investigating."},
        {label:"Yes — a significantly delayed confirmation email is a real issue worth investigating before release", correct:true, feedback:"Correct — customer-visible delays like this deserve investigation, even if the core transaction succeeded."},
        {label:"No — email delays are always the email provider's fault, never worth reporting", correct:false, feedback:"Incorrect — assuming the cause without investigating isn't a safe default."}
      ]}},
  { key:"reqreview", label:"Stage 4 — Review the Pull Request",
    intro:"Before merging, review the Pull Request for this release. Click anything worth flagging.",
    cfg:{ segments:[
      {text:"PR: 'Update payment provider integration for release 9.3.' ", flag:false, static:true},
      {text:"The diff changes how failed payments are retried but includes no new test coverage for the retry logic", flag:true},
      {text:". The description states ", flag:false, static:true},
      {text:"'tested locally, ready to merge' with no detail on what was actually tested", flag:true},
      {text:".", flag:false, static:true}
    ]}},
  { key:"decision", label:"Stage 5 — Identify a Defect",
    intro:"During testing, you spot something worth classifying carefully.",
    cfg:{ scenario:"After a failed payment retries successfully, the order confirmation shows the ORIGINAL failed amount, not the amount actually charged on retry. How should this be classified?",
      options:[
        {label:"Not a real defect — the order still went through fine", correct:false, feedback:"Incorrect — showing the wrong charged amount to a customer is a real, serious defect, even though the transaction itself succeeded."},
        {label:"A real defect — the confirmation must show the actual amount charged; this affects customer trust and financial accuracy", correct:true, feedback:"Correct — an incorrect displayed amount is a serious, customer-facing data integrity issue."},
        {label:"A real defect, but only worth fixing after the release ships", correct:false, feedback:"Incorrect — a financial display inaccuracy like this is serious enough to address before shipping, not after."}
      ]}},
  { key:"reportbuilder", label:"Stage 6 — Create a GitHub Issue",
    intro:"File a professional GitHub Issue for this defect.",
    cfg:{
      scenario:"Bug: after a failed payment retries successfully, the order confirmation displays the original failed amount instead of the actual amount charged.",
      fields:[
        {key:"title", label:"Title",
          options:[
            {text:"Wrong amount shown", tier:"weak", feedback:"Too vague — doesn't say when or what specifically."},
            {text:"Order confirmation shows wrong amount after retry", tier:"ok", feedback:"Better, but not fully specific about the exact behavior."},
            {text:"Order confirmation shows original failed amount instead of actual retried charge amount", tier:"best", feedback:"Specific and immediately clear."}
          ]},
        {key:"description", label:"Description",
          options:[
            {text:"It's wrong after retry", tier:"weak", feedback:"No steps, no expected/actual detail."},
            {text:"After a failed payment retries, the confirmation shows the wrong amount", tier:"ok", feedback:"Missing exact steps and the expected vs actual result."},
            {text:"Steps: 1) Trigger a payment failure 2) Retry with a valid method 3) View the order confirmation. Expected: confirmation shows the actual amount charged on the successful retry. Actual: confirmation still shows the original failed attempt's amount.", tier:"best", feedback:"Precise, numbered, and includes expected vs actual."}
          ]},
        {key:"priority", label:"Priority",
          options:[
            {text:"Low", tier:"weak", feedback:"Understated — this is a financial display accuracy issue affecting customer trust."},
            {text:"Medium", tier:"ok", feedback:"Closer, but incorrect charged amounts shown to customers deserve urgent attention."},
            {text:"High", tier:"best", feedback:"Correct — financial display inaccuracies are serious, customer-facing issues."}
          ]},
        {key:"labels", label:"Labels",
          options:[
            {text:"(none)", tier:"weak", feedback:"No labels makes this Issue much harder to filter and find later."},
            {text:"bug", tier:"ok", feedback:"Better, but more specific labels help the team filter and prioritize faster."},
            {text:"bug, payments, release-9.3", tier:"best", feedback:"Specific, consistent labels make this Issue easy to filter and track."}
          ]}
      ]
    }},
  { key:"decision", label:"Stage 7 — Verify the Fix",
    intro:"The developer fixes the confirmation display bug. You retest.",
    cfg:{ scenario:"After a failed-then-successful retry, the confirmation now shows the correct retried amount. What's the correct retest outcome?",
      options:[
        {label:"Fail — retest something else first to be sure", correct:false, feedback:"Incorrect — the actual result now matches the expected result; there's no basis to fail it."},
        {label:"Pass — actual result matches the expected result", correct:true, feedback:"Correct — the fix is verified against the documented expected behavior."},
        {label:"Blocked — can't be determined from this information", correct:false, feedback:"Incorrect — you have a clear, observable, comparable result here."}
      ]}},
  { key:"terminal", label:"Stage 8 — Merge the Testing Branch",
    intro:"Testing is complete and the fix is verified. Merge your branch back into main to finalize release 9.3.",
    cfg:{ steps:[
      {instruction:"Switch to main.", accept:["git switch main","git checkout main"], output:["Switched to branch 'main'"], hint:"Format: git switch <branch-name>"},
      {instruction:"Merge 'qa/release-9-3' into main.", accept:["git merge qa/release-9-3"], output:["Updating c88b201..e5f7a12","Fast-forward"," src/payments.js | 22 +++++++++++++---------"," test-notes.md   |  8 ++++++++"], hint:"Format: git merge <branch-name>"}
    ]}}
];

return {
  lead: "Your sixth assignment as a QA OPS recruit. Learn Git and GitHub exactly as they're used in a real Agile QA team, with a hands-on interactive terminal.",
  brief: "by the end of this module you'll be comfortable with Git's core commands, branching and merging, resolving conflicts, and collaborating through GitHub Pull Requests and Issues — all practiced through a real interactive terminal.",
  outcomes: ["20 hands-on chapters, most practiced through a live interactive terminal simulator","A merge conflict resolution puzzle and a Pull Request review exercise","A realistic Final Boss mission simulating a full release, from clone to merge"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart Release 9.3 — Full Repository Simulation", stages: BOSS_STAGES,
    debrief: "You cloned the repository, created and worked on a testing branch, pulled the latest updates, made a judgment call during testing, reviewed a Pull Request, identified and reported a defect on GitHub, verified the fix, and merged the release — a complete Git workflow, run exactly like a working QA Engineer." }
};
});
