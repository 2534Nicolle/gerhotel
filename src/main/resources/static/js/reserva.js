$(document).ready(function() {
	loadRoom();

	$("#reservationForm").submit(function(event) {
		event.preventDefault();
		const id = $("#reservationId").val();
		if (id) {
			updateReservation(id);
		} else {
			addReservation();
		}
	});
});

function loadReservations() {
	$.getJSON("/reserva", function(data) {
		$("#reservationTableBody").empty();
		data.forEach(reservation => {
			$("#reservationTableBody").append(
				`<tr>
				<td>${reservation.hospede.name}</td>
				<td>${reservation.quarto.num}</td>
				<td>${reservation.checkInData}</td>
				<td>${reservation.checkOutData}</td>
				<td>
				 <button class="btn btn-sm btn-warning" onclick="loadReservationForEdit(${reservation.id})">Edit</button>
				 <button class="btn btn-sm btn-danger" onclick="deleteReservation(${reservation.id})">Delete</button>
				 </td>
				 </tr>`
			);
		});
	});
}

function carregarHospedes() {
	$.ajax({
		url: "/hospede",
		type: "GET",
		success:function (data) {
			var reservationGuest = $("#reservationGuest");
			reservationGuest.empty();
			data.forEach(function (hospede) {
				var option = "<option value='" + hospede.id + "'>" + hospede.name + "</option>";
				reservationGuest.append(option);
			});
		},
		error: function (error) {
			console.log("Erro ao carregar hóspedes:", error);
		}
	});
}
		
function carregarQuartos() {
	$.ajax({
			url: "/quarto",
			type: "GET",
			success: function (data) {
				var reservationRoom = $("#reservationRoom");
				reservationRoom.empty();
				data.forEach(function (quarto) {
					var option = "<option value='" + quarto.id + "'>" + quarto.num + "</option>";
					reservationRoom.append(option);
				});
			},
			error: function (error) {
				console.log("Erro ao carregar quartos:", error);
			}
		});
	}

	
	function showAddReservationForm() {
		
		$('#formTitle'). text('Add Reserva');
		$('#reservationID'). val('');
		$('#reservationGuest'). val('');
		$('#reservationRoom'). val('');
		$('#reservationCheckIn'). val('');
		$('#reservationCheckOut'). val('');
		$('#reservationFormModal'). show();
		
		carregarHospedes();
		  carregarQuartos();
	}
	
	function loadReservationForEdit(id) {
		$.getJSON(`/reserva/${id}`, function(reservation) {
			showEditReservationForm(reservation.id, reservation.hospede.id, reservation.quarto.id, reservation.checkInData, reservation.checkOutData);
		});
	}
	
	function showEditReservationForm(id, guestId, roomId, checkInDate, checkOutDate) {
		$('#formTitle'). text('Edit Reserva');
		$('#reservationID'). val(id);
		$('#reservationGuest'). val(guestId);
		$('#reservationRoom'). val(roomId);
		$('#reservationCheckIn'). val(checkInDate);
		$('#reservationCheckOut'). val(checkOutDate);
		$('#reservationFormModal'). show();
		
		carregarHospedes();
		  carregarQuartos();
		