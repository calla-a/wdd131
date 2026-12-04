const inputElement = document.querySelector("#favchap");
const button = document.querySelector("button");
const listElement = document.querySelector("#list");


button.addEventListener("click", function () {
	if (inputElement.value != "") {
		const li = document.createElement("li");
		li.textContent = inputElement.value;

		const deleteButton = document.createElement("button");
		deleteButton.textContent = "❌";
		deleteButton.addEventListener("click", function () {
			listElement.removeChild(li);
			inputElement.focus();
		});

		li.appendChild(deleteButton);

		listElement.appendChild(li);

		inputElement.value = "";
	}

	inputElement.focus();
});

function displayList(item) {
	const li = document.createElement("li");
	const deleteButton = document.createElement("button");

	li.textContent = item;
	deleteButton.textContent = "❌";
	deleteButton.classList.add("delete");

	li.appendChild(deleteButton);
	listElement.appendChild(li);

	deleteButton.addEventListener("click", () => {
		listElement.removeChild(li);
		deleteChapter(li.textContent);
		inputElement.focus();
	});
}

function setChapterList() {
	localStorage.setItem("bomChapters", JSON.stringify(chaptersArray));
}

function getChapterList() {
	return JSON.parse(localStorage.getItem("bomChapters"));
}

function deleteChapter(chapter) {
	chapter = chapter.slice(0, chapter.length - 1);
	chaptersArray = chaptersArray.filter((entry) => entry !== chapter);
	setChapterList();
}