package com.examly.springapp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;


import com.examly.springapp.model.Facility;
import com.examly.springapp.model.ParkingSlot;

public interface ParkingSlotRepository  extends JpaRepository<ParkingSlot,Long>{
    List<ParkingSlot> findByAvailableTrue();
      List<ParkingSlot> findByFacility(Facility facility);
   /* crt  List<ParkingSlot> findByFacilityFacilityId(Long facilityId);  */
      Optional<ParkingSlot> findBySlotNumber(String slotNumber);
 List<ParkingSlot> findByFacility_FacilityId(Long facilityId);
 List<ParkingSlot> findByFacility_FacilityIdAndAvailableTrue(Long facilityId);

}
