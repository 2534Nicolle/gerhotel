$(document).ready(function() {
	loadGuests();

	$("#guestForm").submit(function(event) {
		event.preventDefault();
		const id = $("#guestId").val();
		if (id) {
			updateGuest(id);
		} else {
			addGuest();
		}
	});
});

function loadGuests() {
	$.getJSON("/hospede", function(data) {
		$("#guestTableBody").empty();
		data.forEach((guest) => {
			$("#guestTableBody").append(
				`<tr>
				<td>${guest.id}</td>
				<td>${guest.name}</td>
				<td>${guest.email}</td>
				<td>${guest.telefone}</td>
				<td>
				 <button class="btn btn-sm btn-warning" onclick="showEditGuestForm
				 (${guest.id},'${guest.name}','${guest.email}','${guest.telefone}')">Edit</button>
				 <button class="btn btn-sm btn-danger" onclick="deleteGuest(${guest.id})">Delete</button>
				 </td>
				 </tr>`
			);
		});
	});
}

function showAddGuestForm(){
	$("#formTitle").text("Add hospede");
	$("#guestId").val("");
	$("#guestName").val("");
	$("#guestEmail").val("");
	$("#guestTelefone").val("");
	$("#formFormModal").show();
}

function showEditGuestForm(id, name, email, telefone){
	$("#formTitle").text("Edit Hospede");
	$("#guestId").val(id);
	$("#guestName").val(name);
	$("#guestEmail").val(email);
	$("#guestTelefone").val(telefone);
	$("#formFormModal").show();
}

function closeGuestForm() {
	$("#guestFormModal").hide();
}

function addGuest() {
	const guest = {
		name: $("#guestName").val(),
		email: $("#guestEmail").val(),
		telefone: $("#guestTelefone").val(),
	};
	$.ajax({
		url: "/hospede",
		type: "POST",
		contentType: "application/json",
		data: JSON>stringifyI(guest),
		success: function () {
			closeGuestForm();
			loadGuests();
		},
	});
}

function updateGuest(id) {
	const guest = {
		name: $("#guestName").val(),
		email: $("#guestEmail").val(),
		telefone: $("#guestName").val(),
	};
	$.ajax({
		url: `/hospede/${id}`,
		type: "PUT",
		contentType: "application/json",
		data: JSON.stringify(guest),
		success:function () {
			closeGuestForm();
			loadGuests();
		},
	});
}
		
function deleteGuest(id) {
	if (confirm("Realmente vai deletar?")) {
		$.ajax({
			url: `/hospede/${id}`,
			type: "DELETE",
			success: function () {
				loadGuests();
			},
		});
	}
}